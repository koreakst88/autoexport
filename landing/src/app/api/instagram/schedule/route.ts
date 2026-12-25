import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { INSTAGRAM_SESSION_COOKIE, openInstagramSession, sealInstagramSession } from "../../../../lib/instagram-session";
import { ensureScheduleTable } from "../../../../lib/instagram-schedule-db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SITE_ORIGIN = "https://koredigital.co.kr";
const kinds = new Set(["image", "reel", "story-image", "story-video"]);

function mediaUrlIsValid(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && value.length <= 2048;
  } catch { return false; }
}

export async function GET() {
  const session = openInstagramSession((await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value);
  if (!session) return Response.json({ error: "Войди в Instagram через Meta заново." }, { status: 401 });
  try {
    const sql = await ensureScheduleTable();
    const rows = await sql`SELECT id, scheduled_at AS "scheduledAt", kind, caption, status, error_message AS error
      FROM instagram_scheduled_posts WHERE account_id = ${session.accountId} AND status IN ('scheduled', 'processing', 'failed')
      ORDER BY scheduled_at ASC LIMIT 50`;
    return Response.json({ jobs: rows }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.error("Instagram schedule read failed", error instanceof Error ? error.message : "unknown_error");
    return Response.json({ error: "База расписания не подключена или недоступна." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== SITE_ORIGIN) return Response.json({ error: "Недопустимый источник запроса." }, { status: 403 });
  const session = openInstagramSession((await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value);
  if (!session) return Response.json({ error: "Войди в Instagram через Meta заново." }, { status: 401 });
  let input: { kind?: unknown; mediaUrl?: unknown; caption?: unknown; scheduledAt?: unknown };
  try { input = await request.json() as typeof input; } catch { return Response.json({ error: "Некорректный запрос." }, { status: 400 }); }

  const kind = input.kind;
  const mediaUrl = input.mediaUrl;
  const caption = typeof input.caption === "string" ? input.caption.trim() : "";
  const scheduledAt = typeof input.scheduledAt === "string" ? new Date(input.scheduledAt) : new Date(NaN);
  const now = Date.now();
  if (typeof kind !== "string" || !kinds.has(kind)) return Response.json({ error: "Выбери фото, Reel или Story." }, { status: 400 });
  if (!mediaUrlIsValid(mediaUrl)) return Response.json({ error: "Нужна публичная HTTPS-ссылка на медиафайл." }, { status: 400 });
  if (caption.length > 2200) return Response.json({ error: "Подпись Instagram ограничена 2200 символами." }, { status: 400 });
  if (!Number.isFinite(scheduledAt.getTime()) || scheduledAt.getTime() < now + 180_000) {
    return Response.json({ error: "Выбери время минимум через 3 минуты." }, { status: 400 });
  }
  const tokenExpiry = Math.min(session.expiresAt - 60_000, now + 29 * 24 * 60 * 60 * 1000);
  if (scheduledAt.getTime() >= tokenExpiry) return Response.json({ error: "Это подключение истекает раньше выбранного времени. Переподключи Instagram и попробуй снова." }, { status: 400 });

  try {
    const sql = await ensureScheduleTable();
    const id = randomUUID();
    await sql`INSERT INTO instagram_scheduled_posts (id, account_id, scheduled_at, kind, media_url, caption, session_blob)
      VALUES (${id}, ${session.accountId}, ${scheduledAt.toISOString()}, ${kind}, ${mediaUrl}, ${caption}, ${sealInstagramSession(session)})`;
    return Response.json({ ok: true, id, scheduledAt: scheduledAt.toISOString() }, { status: 201 });
  } catch (error) {
    console.error("Instagram schedule create failed", error instanceof Error ? error.message : "unknown_error");
    return Response.json({ error: "Не удалось сохранить расписание в базе." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (request.headers.get("origin") !== SITE_ORIGIN) return Response.json({ error: "Недопустимый источник запроса." }, { status: 403 });
  const session = openInstagramSession((await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value);
  if (!session) return Response.json({ error: "Войди в Instagram через Meta заново." }, { status: 401 });
  let id = "";
  try { id = String((await request.json() as { id?: unknown }).id ?? ""); } catch { /* invalid request */ }
  if (!/^[0-9a-f-]{36}$/i.test(id)) return Response.json({ error: "Некорректный ID публикации." }, { status: 400 });
  try {
    const sql = await ensureScheduleTable();
    const rows = await sql`UPDATE instagram_scheduled_posts SET status = 'cancelled', updated_at = now()
      WHERE id = ${id} AND account_id = ${session.accountId} AND status = 'scheduled' RETURNING id`;
    if (!rows.length) return Response.json({ error: "Эту запись нельзя отменить: возможно, она уже обрабатывается или опубликована." }, { status: 409 });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Instagram schedule cancellation failed", error instanceof Error ? error.message : "unknown_error");
    return Response.json({ error: "Не удалось отменить расписание." }, { status: 503 });
  }
}

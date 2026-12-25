import { cookies } from "next/headers";
import { INSTAGRAM_SESSION_COOKIE, openInstagramSession } from "../../../../lib/instagram-session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const GRAPH_VERSION = "v27.0";
const SITE_ORIGIN = "https://koredigital.co.kr";

type Comment = { id: string; text?: string; username?: string; timestamp?: string; like_count?: number; hidden?: boolean; parent_id?: string };
type MetaBody = { data?: Comment[]; id?: string; success?: boolean; error?: { code?: number; message?: string } };

async function metaRequest(path: string, token: string, method: "GET" | "POST" | "DELETE", params: Record<string, string> = {}) {
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${path}`);
  if (method === "GET" || method === "DELETE") {
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    url.searchParams.set("access_token", token);
  }
  const response = await fetch(url, {
    method,
    ...(method === "POST" ? { body: new URLSearchParams({ ...params, access_token: token }) } : {}),
    cache: "no-store",
    signal: AbortSignal.timeout(12_000),
  });
  const body = (await response.json()) as MetaBody;
  if (!response.ok) throw new Error(body.error?.message || `Meta API ${body.error?.code ?? response.status}`);
  return body;
}

export async function GET(request: Request) {
  const session = openInstagramSession((await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value);
  if (!session) return Response.json({ error: "Войди в Instagram через Meta заново." }, { status: 401 });
  const mediaId = new URL(request.url).searchParams.get("mediaId")?.trim();
  if (!mediaId || !/^\d{5,30}$/.test(mediaId)) return Response.json({ error: "Некорректный ID публикации." }, { status: 400 });
  try {
    const result = await metaRequest(`${mediaId}/comments`, session.accessToken, "GET", {
      fields: "id,text,username,timestamp,like_count,hidden,parent_id",
      limit: "100",
      order: "reverse_chronological",
    });
    return Response.json({ comments: result.data ?? [] }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.warn("Instagram comments read failed", error instanceof Error ? error.message.slice(0, 200) : "unknown_error");
    return Response.json({ error: "Meta не вернула комментарии. Проверь доступ instagram_manage_comments." }, { status: 502 });
  }
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== SITE_ORIGIN) return Response.json({ error: "Недопустимый источник запроса." }, { status: 403 });
  const session = openInstagramSession((await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value);
  if (!session) return Response.json({ error: "Войди в Instagram через Meta заново." }, { status: 401 });

  let input: { commentId?: unknown; action?: unknown; message?: unknown; hidden?: unknown };
  try { input = await request.json() as typeof input; } catch { return Response.json({ error: "Некорректный запрос." }, { status: 400 }); }
  const commentId = typeof input.commentId === "string" ? input.commentId : "";
  const action = input.action;
  if (!/^\d{5,30}$/.test(commentId)) return Response.json({ error: "Некорректный ID комментария." }, { status: 400 });
  try {
    if (action === "reply") {
      const message = typeof input.message === "string" ? input.message.trim() : "";
      if (!message || message.length > 1000) return Response.json({ error: "Ответ должен содержать от 1 до 1000 символов." }, { status: 400 });
      await metaRequest(`${commentId}/replies`, session.accessToken, "POST", { message });
    } else if (action === "hide" && typeof input.hidden === "boolean") {
      await metaRequest(commentId, session.accessToken, "POST", { hide: String(input.hidden) });
    } else if (action === "delete") {
      await metaRequest(commentId, session.accessToken, "DELETE");
    } else return Response.json({ error: "Неизвестное действие." }, { status: 400 });
    return Response.json({ ok: true });
  } catch (error) {
    console.warn("Instagram comment action failed", error instanceof Error ? error.message.slice(0, 200) : "unknown_error");
    return Response.json({ error: "Meta не выполнила действие. Проверь доступ к комментариям." }, { status: 502 });
  }
}

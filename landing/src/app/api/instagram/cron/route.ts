import { openInstagramSession } from "../../../../lib/instagram-session";
import { publishInstagramMedia } from "../../../../lib/instagram-publish";
import { ensureScheduleTable } from "../../../../lib/instagram-schedule-db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401, headers: { "cache-control": "no-store" } });
  }
  try {
    const sql = await ensureScheduleTable();
    const jobs = await sql`WITH candidate AS (
        SELECT id FROM instagram_scheduled_posts
        WHERE status = 'scheduled' AND scheduled_at <= now()
        ORDER BY scheduled_at ASC FOR UPDATE SKIP LOCKED LIMIT 1
      )
      UPDATE instagram_scheduled_posts AS job
      SET status = 'processing', updated_at = now()
      FROM candidate WHERE job.id = candidate.id
      RETURNING job.id, job.kind, job.media_url AS "mediaUrl", job.caption, job.session_blob AS "sessionBlob"`;
    const job = jobs[0] as { id: string; kind: string; mediaUrl: string; caption: string; sessionBlob: string } | undefined;
    if (!job) return Response.json({ processed: 0 }, { headers: { "cache-control": "no-store" } });

    const session = openInstagramSession(job.sessionBlob);
    if (!session) {
      await sql`UPDATE instagram_scheduled_posts SET status = 'failed', error_message = 'Подключение Meta истекло; переподключите Instagram и создайте расписание заново.', updated_at = now() WHERE id = ${job.id}`;
      return Response.json({ processed: 1, status: "failed", reason: "session_expired" }, { headers: { "cache-control": "no-store" } });
    }
    try {
      const mediaId = await publishInstagramMedia(session, job.kind, job.mediaUrl, job.caption);
      await sql`UPDATE instagram_scheduled_posts SET status = 'published', published_media_id = ${mediaId}, error_message = NULL, updated_at = now() WHERE id = ${job.id}`;
      return Response.json({ processed: 1, status: "published" }, { headers: { "cache-control": "no-store" } });
    } catch (error) {
      const message = error instanceof Error ? error.message.slice(0, 500) : "Неизвестная ошибка Meta.";
      await sql`UPDATE instagram_scheduled_posts SET status = 'failed', error_message = ${message}, updated_at = now() WHERE id = ${job.id}`;
      return Response.json({ processed: 1, status: "failed" }, { headers: { "cache-control": "no-store" } });
    }
  } catch (error) {
    console.error("Instagram schedule cron failed", error instanceof Error ? error.message : "unknown_error");
    return Response.json({ error: "Не удалось обработать расписание." }, { status: 503, headers: { "cache-control": "no-store" } });
  }
}

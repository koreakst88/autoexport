import { cookies } from "next/headers";
import { INSTAGRAM_SESSION_COOKIE, openInstagramSession } from "../../../../lib/instagram-session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const GRAPH_VERSION = "v27.0";
const SITE_ORIGIN = "https://koredigital.co.kr";

type MetaResult = { id?: string; error?: { message?: string; code?: number } };

async function postMeta(path: string, token: string, params: Record<string, string>) {
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${path}`);
  const body = new URLSearchParams({ ...params, access_token: token });
  const response = await fetch(url, {
    method: "POST",
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const result = (await response.json()) as MetaResult;
  if (!response.ok || !result.id) {
    console.error("Instagram publish request failed", {
      path,
      httpStatus: response.status,
      code: result.error?.code ?? null,
      message: result.error?.message?.slice(0, 240) ?? null,
    });
    throw new Error("Meta не приняла запрос на публикацию. Проверь разрешение публикации и ссылку на файл.");
  }
  return result.id;
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== SITE_ORIGIN) {
    return Response.json({ error: "Недопустимый источник запроса." }, { status: 403 });
  }

  const session = openInstagramSession((await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value);
  if (!session) return Response.json({ error: "Подключение Instagram истекло. Войди через Meta заново." }, { status: 401 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Не удалось прочитать форму." }, { status: 400 });
  }

  const mediaUrl = String(form.get("mediaUrl") ?? "").trim();
  const caption = String(form.get("caption") ?? "").trim();
  const kind = String(form.get("kind") ?? "image");
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(mediaUrl);
  } catch {
    return Response.json({ error: "Укажи публичную HTTPS-ссылку на медиафайл." }, { status: 400 });
  }
  if (parsedUrl.protocol !== "https:" || parsedUrl.username || parsedUrl.password) {
    return Response.json({ error: "Ссылка должна быть публичной HTTPS-ссылкой без логина и пароля." }, { status: 400 });
  }
  if (caption.length > 2200) return Response.json({ error: "Подпись Instagram ограничена 2200 символами." }, { status: 400 });
  if (!["image", "reel", "story-image", "story-video"].includes(kind)) return Response.json({ error: "Выбери фото, Reel или Story." }, { status: 400 });

  try {
    const containerParams: Record<string, string> = { caption };
    if (kind === "image") containerParams.image_url = mediaUrl;
    else if (kind === "story-image") {
      containerParams.media_type = "STORIES";
      containerParams.image_url = mediaUrl;
    } else if (kind === "story-video") {
      containerParams.media_type = "STORIES";
      containerParams.video_url = mediaUrl;
    } else {
      containerParams.media_type = "REELS";
      containerParams.video_url = mediaUrl;
      containerParams.share_to_feed = "true";
    }

    const creationId = await postMeta(`${session.accountId}/media`, session.accessToken, containerParams);
    if (kind === "reel" || kind === "story-video") {
      let ready = false;
      for (let attempt = 0; attempt < 12; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 2500));
        const statusUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${creationId}`);
        statusUrl.searchParams.set("fields", "status_code");
        statusUrl.searchParams.set("access_token", session.accessToken);
        const statusResponse = await fetch(statusUrl, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
        const status = (await statusResponse.json()) as { status_code?: string; error?: { code?: number } };
        if (!statusResponse.ok) throw new Error("Meta не смогла обработать видео Reel.");
        if (status.status_code === "FINISHED") { ready = true; break; }
        if (status.status_code === "ERROR" || status.status_code === "EXPIRED") throw new Error("Meta отклонила видео. Проверь формат файла и попробуй снова.");
      }
      if (!ready) throw new Error("Meta ещё обрабатывает видео. Подожди и попробуй опубликовать снова.");
    }

    const publishedId = await postMeta(`${session.accountId}/media_publish`, session.accessToken, { creation_id: creationId });
    return Response.json({ ok: true, id: publishedId });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Не удалось опубликовать." }, { status: 502 });
  }
}

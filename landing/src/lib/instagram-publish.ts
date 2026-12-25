import type { InstagramSession } from "./instagram-session";

const GRAPH_VERSION = "v27.0";

type MetaResult = { id?: string; error?: { message?: string; code?: number } };

async function postMeta(path: string, token: string, params: Record<string, string>) {
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${path}`);
  const body = new URLSearchParams({ ...params, access_token: token });
  const response = await fetch(url, { method: "POST", body, cache: "no-store", signal: AbortSignal.timeout(20_000) });
  const result = (await response.json()) as MetaResult;
  if (!response.ok || !result.id) {
    console.error("Instagram publishing request failed", {
      path,
      httpStatus: response.status,
      code: result.error?.code ?? null,
      message: result.error?.message?.slice(0, 240) ?? null,
    });
    throw new Error("Meta не приняла запрос на публикацию. Проверь доступ, тип файла и публичность ссылки.");
  }
  return result.id;
}

export async function publishInstagramMedia(session: InstagramSession, kind: string, mediaUrl: string, caption: string) {
  const containerParams: Record<string, string> = { caption };
  if (kind === "image") containerParams.image_url = mediaUrl;
  else if (kind === "story-image") {
    containerParams.media_type = "STORIES";
    containerParams.image_url = mediaUrl;
  } else if (kind === "story-video") {
    containerParams.media_type = "STORIES";
    containerParams.video_url = mediaUrl;
  } else if (kind === "reel") {
    containerParams.media_type = "REELS";
    containerParams.video_url = mediaUrl;
    containerParams.share_to_feed = "true";
  } else throw new Error("Неизвестный формат Instagram.");

  const creationId = await postMeta(`${session.accountId}/media`, session.accessToken, containerParams);
  if (kind === "reel" || kind === "story-video") {
    let ready = false;
    for (let attempt = 0; attempt < 18; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      const statusUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${creationId}`);
      statusUrl.searchParams.set("fields", "status_code");
      statusUrl.searchParams.set("access_token", session.accessToken);
      const statusResponse = await fetch(statusUrl, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
      const status = (await statusResponse.json()) as { status_code?: string };
      if (!statusResponse.ok) throw new Error("Meta не смогла обработать видео.");
      if (status.status_code === "FINISHED") { ready = true; break; }
      if (status.status_code === "ERROR" || status.status_code === "EXPIRED") throw new Error("Meta отклонила видео. Проверь формат и ссылку.");
    }
    if (!ready) throw new Error("Meta ещё обрабатывает видео. Запись оставлена без повторной публикации.");
  }
  return postMeta(`${session.accountId}/media_publish`, session.accessToken, { creation_id: creationId });
}

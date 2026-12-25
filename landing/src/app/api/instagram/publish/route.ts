import { cookies } from "next/headers";
import { INSTAGRAM_SESSION_COOKIE, openInstagramSession } from "../../../../lib/instagram-session";
import { publishInstagramMedia } from "../../../../lib/instagram-publish";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

const SITE_ORIGIN = "https://koredigital.co.kr";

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
    const publishedId = await publishInstagramMedia(session, kind, mediaUrl, caption);
    return Response.json({ ok: true, id: publishedId });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Не удалось опубликовать." }, { status: 502 });
  }
}

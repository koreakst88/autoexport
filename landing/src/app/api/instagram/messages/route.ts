import { cookies } from "next/headers";
import { INSTAGRAM_SESSION_COOKIE, openInstagramSession } from "../../../../lib/instagram-session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const GRAPH_VERSION = "v27.0";
const SITE_ORIGIN = "https://koredigital.co.kr";
type GraphBody = { data?: unknown[]; id?: string; error?: { code?: number; message?: string } };

function sessionFromCookie() {
  return cookies().then((store) => openInstagramSession(store.get(INSTAGRAM_SESSION_COOKIE)?.value));
}

async function readGraph(path: string, token: string, fields: string) {
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${path}`);
  url.searchParams.set("fields", fields);
  url.searchParams.set("access_token", token);
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
  const result = (await response.json()) as GraphBody;
  if (!response.ok) throw new Error(result.error?.message || `Meta error ${result.error?.code ?? response.status}`);
  return result;
}

export async function GET(request: Request) {
  const session = await sessionFromCookie();
  if (!session) return Response.json({ error: "Подключение Instagram истекло." }, { status: 401 });
  if (!session.pageId || !session.pageAccessToken) {
    return Response.json({ error: "Для Direct нужно переподключить Instagram и выбрать связанную Facebook Page." }, { status: 403 });
  }
  const conversationId = new URL(request.url).searchParams.get("conversationId");
  try {
    if (conversationId) {
      if (!/^\d{5,30}$/.test(conversationId)) return Response.json({ error: "Некорректный ID диалога." }, { status: 400 });
      const result = await readGraph(conversationId, session.pageAccessToken, "id,updated_time,participants,messages.limit(50){id,created_time,from,to,message}");
      return Response.json({ conversation: result }, { headers: { "cache-control": "no-store" } });
    }
    const result = await readGraph(`${session.pageId}/conversations?platform=instagram`, session.pageAccessToken, "id,updated_time,participants,unread_count");
    return Response.json({ conversations: result.data ?? [] }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.warn("Instagram Direct read failed", error instanceof Error ? error.message.slice(0, 240) : "unknown_error");
    return Response.json({ error: "Meta не вернула диалоги. Проверь разрешения Direct и доступ к Page." }, { status: 502 });
  }
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== SITE_ORIGIN) return Response.json({ error: "Недопустимый источник запроса." }, { status: 403 });
  const session = await sessionFromCookie();
  if (!session) return Response.json({ error: "Подключение Instagram истекло." }, { status: 401 });
  if (!session.pageId || !session.pageAccessToken) return Response.json({ error: "Для Direct нужно переподключить Instagram через Meta." }, { status: 403 });
  let input: { recipientId?: unknown; message?: unknown };
  try { input = await request.json() as typeof input; } catch { return Response.json({ error: "Некорректный запрос." }, { status: 400 }); }
  const recipientId = typeof input.recipientId === "string" ? input.recipientId : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  if (!/^\d{5,30}$/.test(recipientId) || !message || message.length > 1000) {
    return Response.json({ error: "Укажи получателя и сообщение до 1000 символов." }, { status: 400 });
  }
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${session.pageId}/messages`);
  url.searchParams.set("access_token", session.pageAccessToken);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ recipient: { id: recipientId }, messaging_type: "RESPONSE", message: { text: message } }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const result = (await response.json()) as GraphBody;
    if (!response.ok) throw new Error(result.error?.message || `Meta error ${result.error?.code ?? response.status}`);
    return Response.json({ ok: true, id: result.id }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    console.warn("Instagram Direct send failed", error instanceof Error ? error.message.slice(0, 240) : "unknown_error");
    return Response.json({ error: "Meta не отправила сообщение. Проверь окно ответа и разрешение Direct." }, { status: 502 });
  }
}

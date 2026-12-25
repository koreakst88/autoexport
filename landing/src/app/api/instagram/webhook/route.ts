import { createHmac, timingSafeEqual } from "node:crypto";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  const expected = process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN;

  if (mode === "subscribe" && expected && token === expected && challenge) {
    return new Response(challenge, { status: 200, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
  }
  return new Response("Webhook verification is not configured", { status: 403, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  const appSecret = process.env.INSTAGRAM_APP_SECRET;
  const signature = request.headers.get("x-hub-signature-256");
  if (!appSecret || !signature?.startsWith("sha256=")) {
    return new Response("Webhook signature is missing", { status: 401, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
  }

  const body = Buffer.from(await request.arrayBuffer());
  const expected = createHmac("sha256", appSecret).update(body).digest();
  const suppliedHex = signature.slice("sha256=".length);
  if (!/^[0-9a-f]{64}$/i.test(suppliedHex)) {
    return new Response("Webhook signature is invalid", { status: 401, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
  }
  const supplied = Buffer.from(suppliedHex, "hex");
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return new Response("Webhook signature is invalid", { status: 401, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
  }

  try {
    const payload = JSON.parse(body.toString("utf8")) as { object?: unknown; entry?: unknown };
    if (payload.object !== "instagram" || !Array.isArray(payload.entry)) {
      return new Response("Unsupported webhook payload", { status: 400, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
    }
  } catch {
    return new Response("Invalid JSON payload", { status: 400, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
  }

  return Response.json({ received: true }, { status: 200, headers: { "cache-control": "no-store" } });
}

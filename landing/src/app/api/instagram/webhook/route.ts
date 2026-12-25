export const dynamic = "force-dynamic";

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

export async function POST() {
  return new Response("Webhook receiver is not configured", { status: 503, headers: { "content-type": "text/plain", "cache-control": "no-store" } });
}

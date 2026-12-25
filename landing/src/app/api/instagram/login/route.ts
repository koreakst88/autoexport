import { randomBytes } from "node:crypto";
import { INSTAGRAM_STATE_COOKIE, setCookie } from "../../../../lib/instagram-session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const APP_ID = "1904711864050420";
const CONFIG_ID = "1752547866305662";
const REDIRECT_URI = "https://koredigital.co.kr/api/instagram/callback";

export async function GET() {
  const state = randomBytes(32).toString("hex");
  const loginUrl = new URL("https://www.facebook.com/dialog/oauth");
  loginUrl.searchParams.set("client_id", APP_ID);
  loginUrl.searchParams.set("config_id", CONFIG_ID);
  loginUrl.searchParams.set("redirect_uri", REDIRECT_URI);
  loginUrl.searchParams.set("response_type", "code");
  loginUrl.searchParams.set("override_default_response_type", "true");
  loginUrl.searchParams.set("display", "popup");
  loginUrl.searchParams.set("prompt", "login");
  loginUrl.searchParams.set("state", state);

  return new Response(null, {
    status: 303,
    headers: {
      location: loginUrl.toString(),
      "cache-control": "no-store",
      "set-cookie": setCookie(INSTAGRAM_STATE_COOKIE, state, 600),
    },
  });
}

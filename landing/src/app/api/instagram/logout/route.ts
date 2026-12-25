import { clearCookie, INSTAGRAM_SESSION_COOKIE } from "../../../../lib/instagram-session";

export const dynamic = "force-dynamic";

export async function POST() {
  return new Response(null, {
    status: 303,
    headers: {
      location: "/instagram",
      "cache-control": "no-store",
      "set-cookie": clearCookie(INSTAGRAM_SESSION_COOKIE),
    },
  });
}

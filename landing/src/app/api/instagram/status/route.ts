export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type InstagramProfileResponse = {
  user_id?: string;
  username?: string;
  account_type?: string;
  media_count?: number;
  error?: { code?: number; error_subcode?: number };
};

export async function GET() {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!accessToken) {
    return Response.json(
      { connected: false, error: "token_not_configured" },
      { status: 503, headers: { "cache-control": "no-store" } },
    );
  }

  const url = new URL("https://graph.instagram.com/v27.0/me");
  url.searchParams.set("fields", "user_id,username,account_type,media_count");
  url.searchParams.set("access_token", accessToken);

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await response.json()) as InstagramProfileResponse;

    if (!response.ok || !data.username) {
      return Response.json(
        {
          connected: false,
          error: "instagram_api_rejected_token",
          code: data.error?.code ?? null,
          subcode: data.error?.error_subcode ?? null,
        },
        { status: 502, headers: { "cache-control": "no-store" } },
      );
    }

    return Response.json(
      {
        connected: true,
        username: data.username,
        account_type: data.account_type ?? null,
        media_count: data.media_count ?? null,
        user_id_present: Boolean(data.user_id),
      },
      { headers: { "cache-control": "no-store" } },
    );
  } catch {
    return Response.json(
      { connected: false, error: "instagram_api_unreachable" },
      { status: 502, headers: { "cache-control": "no-store" } },
    );
  }
}

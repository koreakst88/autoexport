export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type InstagramProfileResponse = {
  data?: Array<{ id?: string; username?: string }>;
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

  const url = new URL("https://graph.facebook.com/v27.0/me/assigned_instagram_accounts");
  url.searchParams.set("fields", "id,username");
  url.searchParams.set("access_token", accessToken);

  try {
    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await response.json()) as InstagramProfileResponse;

    if (!response.ok || !Array.isArray(data.data)) {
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

    const account = data.data.find((item) => item.username?.toLowerCase() === "koredigital88");
    if (!account?.id) {
      return Response.json(
        {
          connected: false,
          error: "instagram_account_not_assigned",
          assigned_account_count: data.data.length,
        },
        { status: 404, headers: { "cache-control": "no-store" } },
      );
    }

    return Response.json(
      {
        connected: true,
        username: account.username,
        account_id_present: true,
        assigned_account_count: data.data.length,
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

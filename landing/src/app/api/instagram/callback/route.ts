import { cookies } from "next/headers";
import {
  clearCookie,
  INSTAGRAM_SESSION_COOKIE,
  INSTAGRAM_STATE_COOKIE,
  sealInstagramSession,
  setCookie,
} from "../../../../lib/instagram-session";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const APP_ID = "1904711864050420";
const REDIRECT_URI = "https://koredigital.co.kr/api/instagram/callback";
const GRAPH_VERSION = "v27.0";

type TokenResponse = {
  access_token?: string;
  expires_in?: number;
  error?: { code?: number; error_subcode?: number; type?: string; message?: string };
};
type AccountsResponse = {
  data?: Array<{ id?: string; username?: string }>;
  error?: { code?: number };
};
type PageAccountsResponse = {
  data?: Array<{
    id?: string;
    access_token?: string;
    instagram_business_account?: { id?: string; username?: string };
    connected_instagram_account?: { id?: string; username?: string };
  }>;
};

function pageRedirect(result: string) {
  return new Response(null, {
    status: 303,
    headers: { location: `https://koredigital.co.kr/instagram?${result}`, "cache-control": "no-store" },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const error = url.searchParams.get("error");
  const cookieStore = await cookies();
  const expectedState = cookieStore.get(INSTAGRAM_STATE_COOKIE)?.value;
  const stateCookie = clearCookie(INSTAGRAM_STATE_COOKIE);

  if (error) {
    const response = pageRedirect("error=authorization_cancelled");
    response.headers.append("set-cookie", stateCookie);
    return response;
  }
  if (!code || !state || !expectedState || state !== expectedState) {
    const response = pageRedirect("error=invalid_authorization_state");
    response.headers.append("set-cookie", stateCookie);
    return response;
  }

  const appSecret = process.env.INSTAGRAM_APP_SECRET;
  if (!appSecret) {
    const response = pageRedirect("error=server_not_configured");
    response.headers.append("set-cookie", stateCookie);
    return response;
  }

  try {
    const tokenUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/oauth/access_token`);
    tokenUrl.searchParams.set("client_id", APP_ID);
    tokenUrl.searchParams.set("client_secret", appSecret);
    tokenUrl.searchParams.set("code", code);
    tokenUrl.searchParams.set("redirect_uri", REDIRECT_URI);

    const tokenResponse = await fetch(tokenUrl, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
    const tokenData = (await tokenResponse.json()) as TokenResponse;
    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error("Instagram OAuth token exchange failed", {
        httpStatus: tokenResponse.status,
        code: tokenData.error?.code ?? null,
        subcode: tokenData.error?.error_subcode ?? null,
        type: tokenData.error?.type ?? null,
        message: tokenData.error?.message?.slice(0, 240) ?? null,
      });
      const response = pageRedirect(`error=token_exchange_failed&code=${tokenData.error?.code ?? "unknown"}`);
      response.headers.append("set-cookie", stateCookie);
      return response;
    }

    const accountsUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/me/assigned_instagram_accounts`);
    accountsUrl.searchParams.set("fields", "id,username");
    accountsUrl.searchParams.set("access_token", tokenData.access_token);
    const accountsResponse = await fetch(accountsUrl, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
    const accountsData = (await accountsResponse.json()) as AccountsResponse;
    const account = accountsData.data?.find((item) => item.username?.toLowerCase() === "koredigital88");
    if (!accountsResponse.ok || !account?.id || !account.username) {
      const response = pageRedirect("error=account_not_shared");
      response.headers.append("set-cookie", stateCookie);
      return response;
    }

    let pageId: string | undefined;
    let pageAccessToken: string | undefined;
    let assignedPageCount = 0;
    let managedPageCount = 0;
    try {
      const assignedPagesUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/me/assigned_pages`);
      assignedPagesUrl.searchParams.set("fields", "id,access_token,instagram_business_account{id,username},connected_instagram_account{id,username}");
      assignedPagesUrl.searchParams.set("access_token", tokenData.access_token);
      const assignedPagesResponse = await fetch(assignedPagesUrl, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
      const assignedPages = (await assignedPagesResponse.json()) as PageAccountsResponse;
      assignedPageCount = assignedPages.data?.length ?? 0;
      const isLinked = (page: NonNullable<PageAccountsResponse["data"]>[number]) =>
        page.instagram_business_account?.id === account.id || page.connected_instagram_account?.id === account.id ||
        page.instagram_business_account?.username?.toLowerCase() === "koredigital88" || page.connected_instagram_account?.username?.toLowerCase() === "koredigital88";
      const assignedPage = assignedPages.data?.find(isLinked);
      if (assignedPage?.id) {
        pageId = assignedPage.id;
        pageAccessToken = assignedPage.access_token;
        if (!pageAccessToken) {
          const pageUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${assignedPage.id}`);
          pageUrl.searchParams.set("fields", "id,access_token");
          pageUrl.searchParams.set("access_token", tokenData.access_token);
          const pageResponse = await fetch(pageUrl, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
          const pageData = (await pageResponse.json()) as { id?: string; access_token?: string };
          if (pageResponse.ok && pageData.id === assignedPage.id) pageAccessToken = pageData.access_token;
        }
      }
      if (!pageId || !pageAccessToken) {
        const pagesUrl = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/me/accounts`);
        pagesUrl.searchParams.set("fields", "id,access_token,instagram_business_account{id,username},connected_instagram_account{id,username}");
        pagesUrl.searchParams.set("access_token", tokenData.access_token);
        const pagesResponse = await fetch(pagesUrl, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
        const pagesData = (await pagesResponse.json()) as PageAccountsResponse;
        managedPageCount = pagesData.data?.length ?? 0;
        const linkedPage = pagesData.data?.find(isLinked);
        if (linkedPage?.id && linkedPage.access_token) {
          pageId = linkedPage.id;
          pageAccessToken = linkedPage.access_token;
        }
      }
    } catch {
      // Keep basic Instagram access; Direct reports that Page access needs reauthorization.
    }
    console.info("Instagram Page access probe", {
      assignedPageCount,
      managedPageCount,
      pageTokenAttached: Boolean(pageId && pageAccessToken),
    });

    const expiresIn = Math.max(60, Math.min(tokenData.expires_in ?? 86_400, 30 * 24 * 60 * 60));
    const session = sealInstagramSession({
      accessToken: tokenData.access_token,
      accountId: account.id,
      username: account.username,
      ...(pageId && pageAccessToken ? { pageId, pageAccessToken } : {}),
      expiresAt: Date.now() + expiresIn * 1000,
    });
    const response = pageRedirect("connected=1");
    response.headers.append("set-cookie", setCookie(INSTAGRAM_SESSION_COOKIE, session, expiresIn));
    response.headers.append("set-cookie", stateCookie);
    return response;
  } catch {
    const response = pageRedirect("error=connection_failed");
    response.headers.append("set-cookie", stateCookie);
    return response;
  }
}

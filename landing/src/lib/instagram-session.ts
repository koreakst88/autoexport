import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

export const INSTAGRAM_SESSION_COOKIE = "koredigital_ig_session";
export const INSTAGRAM_STATE_COOKIE = "koredigital_ig_state";

export type InstagramSession = {
  accessToken: string;
  accountId: string;
  username: string;
  pageId?: string;
  pageAccessToken?: string;
  expiresAt: number;
};

function encryptionKey() {
  const appSecret = process.env.INSTAGRAM_APP_SECRET;
  if (!appSecret) throw new Error("Instagram app secret is not configured");
  return createHash("sha256").update("koredigital-instagram-session:").update(appSecret).digest();
}

export function sealInstagramSession(session: InstagramSession) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(session), "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString("base64url")).join(".");
}

export function openInstagramSession(value?: string): InstagramSession | null {
  if (!value) return null;
  try {
    const [ivText, tagText, encryptedText] = value.split(".");
    if (!ivText || !tagText || !encryptedText) return null;
    const decipher = createDecipheriv("aes-256-gcm", encryptionKey(), Buffer.from(ivText, "base64url"));
    decipher.setAuthTag(Buffer.from(tagText, "base64url"));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encryptedText, "base64url")),
      decipher.final(),
    ]).toString("utf8");
    const session = JSON.parse(decrypted) as InstagramSession;
    if (
      typeof session.accessToken !== "string" ||
      typeof session.accountId !== "string" ||
      session.username !== "koredigital88" ||
      typeof session.expiresAt !== "number" ||
      session.expiresAt <= Date.now()
    ) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function setCookie(name: string, value: string, maxAge: number) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

export function clearCookie(name: string) {
  return setCookie(name, "", 0);
}

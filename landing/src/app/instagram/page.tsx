import { cookies } from "next/headers";
import { openInstagramSession, INSTAGRAM_SESSION_COOKIE } from "../../lib/instagram-session";
import styles from "./instagram.module.css";
import { PublishForm } from "./publish-form";
import { CommentManager } from "./comment-manager";
import { DirectInbox } from "./direct-inbox";

export const dynamic = "force-dynamic";

type MediaItem = {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
  like_count?: number;
  comments_count?: number;
};

type GraphResponse<T> = { data?: T; error?: { code?: number } };
type Insight = { name: string; title?: string; values?: Array<{ value?: number }> };

const GRAPH_VERSION = "v27.0";

async function graphGet<T>(path: string, token: string, params: Record<string, string> = {}) {
  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${path}`);
  url.searchParams.set("access_token", token);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
  const body = (await response.json()) as GraphResponse<T>;
  if (!response.ok) throw new Error(`meta_${body.error?.code ?? response.status}`);
  return body.data;
}

function errorMessage(code?: string, apiCode?: string) {
  switch (code) {
    case "authorization_cancelled": return "Вход отменён. Можно начать снова.";
    case "invalid_authorization_state": return "Сеанс входа истёк или не совпал. Начни вход заново.";
    case "token_exchange_failed": return `Meta не завершила обмен кода авторизации${apiCode ? ` (ошибка ${apiCode})` : ""}. Проверяю точную причину.`;
    case "account_not_shared": return "В Meta выбери бизнес-портфель и аккаунт koredigital88, затем подтверди доступ.";
    case "server_not_configured": return "На сервере не задан секрет приложения Meta.";
    case "connection_failed": return "Не удалось связаться с Meta. Попробуй ещё раз.";
    default: return null;
  }
}

function number(value?: number) {
  return typeof value === "number" ? new Intl.NumberFormat("ru-RU").format(value) : "—";
}

export default async function InstagramPage({
  searchParams,
}: {
  searchParams?: Promise<{ connected?: string; error?: string; code?: string }>;
}) {
  const params = await searchParams;
  const sessionValue = (await cookies()).get(INSTAGRAM_SESSION_COOKIE)?.value;
  const session = openInstagramSession(sessionValue);
  const error = errorMessage(params?.error, params?.code);

  if (!session) {
    return (
      <main className={styles.page}>
        <section className={styles.loginCard}>
          <a className={styles.back} href="/">← KoreDigital</a>
          <div className={styles.eyebrow}>INSTAGRAM WORKSPACE</div>
          <h1>Панель аккаунта</h1>
          <p className={styles.intro}>Подключи профессиональный аккаунт Instagram через защищённый вход Meta.</p>
          {error && <p className={styles.error}>{error}</p>}
          {params?.connected === "1" && <p className={styles.error}>Meta вернула аккаунт, но сессия не сохранилась. Начни вход заново.</p>}
          <a className={styles.primary} href="/api/instagram/login">Войти через Meta</a>
          <p className={styles.privacy}>Токен остаётся в зашифрованной HttpOnly cookie и не отправляется в браузерный JavaScript.</p>
        </section>
      </main>
    );
  }

  let media: MediaItem[] = [];
  let insights: Insight[] = [];
  let mediaError = false;
  let insightsError = false;
  try {
    media = (await graphGet<MediaItem[]>(`${session.accountId}/media`, session.accessToken, {
      fields: "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count",
      limit: "18",
    })) ?? [];
  } catch {
    mediaError = true;
  }
  const insightMetrics = ["reach", "profile_views", "accounts_engaged", "total_interactions"];
  const insightResults = await Promise.all(insightMetrics.map(async (metric) => {
    try {
      return (await graphGet<Insight[]>(`${session.accountId}/insights`, session.accessToken, {
        metric,
        period: "day",
      })) ?? [];
    } catch (error) {
      console.warn("Instagram insight metric unavailable", {
        metric,
        error: error instanceof Error ? error.message : "unknown_error",
      });
      return [];
    }
  }));
  insights = insightResults.flat();
  insightsError = insights.length === 0;

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <div>
            <a className={styles.back} href="/">← KoreDigital</a>
            <div className={styles.eyebrow}>INSTAGRAM WORKSPACE</div>
            <h1>@{session.username}</h1>
            <p className={styles.intro}>Подключение активно. Данные загружаются напрямую из Meta.</p>
          </div>
          <form action="/api/instagram/logout" method="post"><button className={styles.secondary}>Выйти</button></form>
        </header>

        <section className={styles.stats} aria-label="Аналитика аккаунта">
          {[
            ["Охват за день", insights.find((item) => item.name === "reach")?.values?.[0]?.value],
            ["Просмотры профиля", insights.find((item) => item.name === "profile_views")?.values?.[0]?.value],
            ["Вовлечённые аккаунты", insights.find((item) => item.name === "accounts_engaged")?.values?.[0]?.value],
            ["Взаимодействия", insights.find((item) => item.name === "total_interactions")?.values?.[0]?.value],
          ].map(([label, value]) => (
            <article className={styles.stat} key={String(label)}>
              <div className={styles.statLabel}>{label}</div>
              <strong>{number(typeof value === "number" ? value : undefined)}</strong>
            </article>
          ))}
        </section>
        {insightsError && <p className={styles.notice}>Meta пока не вернула метрики Insights для этого аккаунта. Проверь, что Instagram Insights доступны для выбранного профессионального аккаунта.</p>}
        {!insightsError && insights.length < insightMetrics.length && <p className={styles.notice}>Часть показателей пока недоступна через Meta для этого аккаунта. Доступные значения загружены; недоступные отмечены «—».</p>}

        <PublishForm />
        <DirectInbox enabled={Boolean(session.pageId && session.pageAccessToken)} ownAccountId={session.accountId} />

        <section className={styles.content}>
          <div className={styles.sectionHeading}>
            <div><div className={styles.eyebrow}>CONTENT</div><h2>Последние публикации</h2></div>
            <span>{media.length} загружено</span>
          </div>
          {mediaError ? (
            <p className={styles.notice}>Не удалось загрузить публикации. Проверь разрешение basic для конфигурации Meta.</p>
          ) : media.length === 0 ? (
            <p className={styles.notice}>Meta пока не вернула публикации этого аккаунта.</p>
          ) : (
            <div className={styles.grid}>
              {media.map((item) => {
                const image = item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url;
                return (
                  <article className={styles.post} key={item.id}>
                    {image ? <img src={image} alt="" loading="lazy" /> : <div className={styles.noImage}>Instagram</div>}
                    <div className={styles.postBody}>
                      <div className={styles.postMeta}>{item.media_type ?? "POST"} · {item.timestamp ? new Date(item.timestamp).toLocaleDateString("ru-RU") : ""}</div>
                      <p>{item.caption || "Без подписи"}</p>
                      <div className={styles.engagement}>♥ {number(item.like_count)} <span>·</span> Комментарии {number(item.comments_count)}</div>
                      <CommentManager mediaId={item.id} />
                      {item.permalink && <a href={item.permalink} target="_blank" rel="noreferrer">Открыть в Instagram ↗</a>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const error = url.searchParams.get("error_description") ?? url.searchParams.get("error");
  const code = url.searchParams.get("code");
  const title = error ? "Подключение Instagram не завершено" : code ? "Instagram вернул код авторизации" : "Адрес возврата Instagram работает";
  const detail = error
    ? "Meta вернула отказ или ошибку. Вернитесь в приложение и проверьте разрешения."
    : code
      ? "Код авторизации получен. Для завершения подключения его должен безопасно обработать сервер приложения."
      : "Этот адрес доступен. Для входа через Meta используйте его как URL переадресации.";
  return new Response(`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title><body style="font:16px system-ui;max-width:42rem;margin:4rem auto;padding:0 1rem"><h1>${title}</h1><p>${detail}</p><p><a href="https://koredigital.co.kr">Вернуться на KoreDigital</a></p></body></html>`, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

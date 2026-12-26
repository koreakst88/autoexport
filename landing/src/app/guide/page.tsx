import type { Metadata } from "next";
import styles from "./guide.module.css";

export const metadata: Metadata = {
  title: "Бесплатный гайд: Instagram и Facebook Ads в ChatGPT — KoreDigital",
  description:
    "Пошаговый гайд от Евгения Кима: как подключить Instagram и Meta Ads к ChatGPT. Бесплатный PDF, браузерная версия и архив с файлами для настройки.",
  alternates: { canonical: "/guide" },
  openGraph: {
    title: "Instagram и Meta Ads в ChatGPT — бесплатный гайд от KoreDigital",
    description:
      "Пошаговая инструкция, PDF и архив с файлами настройки от Евгения Кима.",
    url: "https://koredigital.co.kr/guide",
    type: "article",
    siteName: "KoreDigital",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram и Meta Ads в ChatGPT — бесплатный гайд от KoreDigital",
    description:
      "Пошаговая инструкция, PDF и архив с файлами настройки от Евгения Кима.",
  },
};

export default function GuidePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="/" aria-label="KoreDigital, на главную">
          <span className={styles.mark}>K</span>
          <span>KORE<span>DIGITAL</span></span>
        </a>
        <a className={styles.back} href="/">← kore digital</a>
      </header>

      <section className={styles.hero}>
        <div className={styles.kicker}><span /> БЕСПЛАТНАЯ ПОШАГОВАЯ ИНСТРУКЦИЯ</div>
        <h1>Instagram и Meta Ads в ChatGPT</h1>
        <p className={styles.lead}>
          Подключите свои профили и анализируйте контент и рекламу из ChatGPT.
          Для личного Instagram всё настраивается на вашем компьютере.
        </p>

        <div className={styles.actions}>
          <a className={styles.primary} href="/guide/KoreDigital-Instagram-Ads-ChatGPT.pdf" download>
            Скачать PDF <span aria-hidden="true">↓</span>
          </a>
          <a className={styles.secondary} href="#read">Читать на сайте <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.facts}>
          <span>13 страниц</span><i /><span>Mac и Windows</span><i /><span>Без кода</span>
        </div>
        <a className={styles.bundle} href="/guide/KoreDigital-Instagram-Ads-ChatGPT.zip" download>
          Для подключения Instagram скачайте архив с файлом настройки и запросами ↓
        </a>
        <div className={styles.note}>
          Публикация профиля и настройка доступа у Meta могут отличаться.
          В гайде есть два варианта входа и список частых ошибок.
        </div>
      </section>

      <section className={styles.contents} aria-label="Содержание гайда">
        <div><b>01</b><span>Подключить Facebook Ads</span></div>
        <div><b>02</b><span>Настроить доступ к Instagram</span></div>
        <div><b>03</b><span>Посмотреть публикации и статистику</span></div>
        <div><b>04</b><span>Отключить доступ, когда он не нужен</span></div>
      </section>

      <section className={styles.read} id="read">
        <div className={styles.sectionHead}>
          <div><div className={styles.kicker}>ВСЕ ШАГИ, ССЫЛКИ И ПОДСКАЗКИ</div><h2>Читайте гайд</h2></div>
          <a href="/guide/KoreDigital-Instagram-Ads-ChatGPT.pdf" download>Скачать PDF ↗</a>
        </div>
        <iframe
          className={styles.reader}
          src="/guide/reader.html#p1"
          title="Пошаговый гайд по Instagram и Meta Ads в ChatGPT"
          loading="lazy"
        />
        <a className={styles.bundle} href="/guide/KoreDigital-Instagram-Ads-ChatGPT.zip" download>
          Скачать полный комплект, включая файл InstagramReader ↓
        </a>
      </section>

      <section className={styles.help}>
        <div className={styles.kicker}><span /> ЕСЛИ ЗАХОТИТЕ ПОРУЧИТЬ НАСТРОЙКУ</div>
        <h2>Настрою всё под ключ</h2>
        <p>
          Если где-то застряли или просто не хочется возиться с настройками,
          напишите в Direct. Обсудим ваш аккаунт и нужный доступ.
        </p>
        <a className={styles.primary} href="https://ig.me/m/koredigital88">
          Написать Евгению в Direct <span aria-hidden="true">↗</span>
        </a>
        <small>Никому не присылайте пароли или токены доступа.</small>
      </section>

      <footer className={styles.footer}>
        <a className={styles.brand} href="/"><span className={styles.mark}>K</span><span>KORE<span>DIGITAL</span></span></a>
        <span>Евгений Ким · @koredigital88</span>
        <a href="https://instagram.com/koredigital88">Instagram ↗</a>
      </footer>
    </main>
  );
}

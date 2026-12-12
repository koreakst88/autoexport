import type { Metadata, Viewport } from "next";
import { Golos_Text, JetBrains_Mono } from "next/font/google";
import Metrica from "./metrica";
import "./globals.css";

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F5F1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://koredigital.co.kr"),
  title: "KoreDigital — Евгений Ким, разработчик сайтов и Telegram-приложений",
  description:
    "Евгений Ким (KoreDigital): разрабатываю коммерческие сайты, Telegram-приложения и собственные цифровые продукты. Подключаю зарубежные автокаталоги к готовым сайтам.",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://koredigital.co.kr",
    siteName: "KoreDigital",
    title: "KoreDigital — Евгений Ким, разработчик сайтов и Telegram-приложений",
    description:
      "Разрабатываю сайты, Telegram-приложения, собственные цифровые продукты и подключаю зарубежные автокаталоги к готовым сайтам.",
    images: [
      {
        url: "/work/chestnyprigon.png",
        width: 1440,
        height: 900,
        alt: "KoreDigital — сайты, Telegram-приложения и цифровые продукты Евгения Кима",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KoreDigital — Евгений Ким, разработчик сайтов и Telegram-приложений",
    description:
      "Разрабатываю сайты, Telegram-приложения, собственные цифровые продукты и подключаю зарубежные автокаталоги к готовым сайтам.",
    images: ["/work/chestnyprigon.png"],
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${golos.variable} ${jetbrainsMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Перейти к содержанию
        </a>
        {children}
        <Metrica />
      </body>
    </html>
  );
}

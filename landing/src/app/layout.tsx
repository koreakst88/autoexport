import type { Metadata, Viewport } from "next";
import { Golos_Text } from "next/font/google";
import Metrica from "./metrica";
import "./globals.css";

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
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
    "Евгений Ким (KoreDigital): разрабатываю сайты, Telegram-приложения и цифровые продукты. Интегрирую каталоги авто из Кореи, Китая и Европы в действующие сайты.",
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
      "Разрабатываю сайты, Telegram-приложения и цифровые продукты. Подключаю каталоги автомобилей из Кореи, Китая и Европы к действующим сайтам.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KoreDigital — Евгений Ким, разработчик сайтов и Telegram-приложений",
    description:
      "Разрабатываю сайты, Telegram-приложения и цифровые продукты. Подключаю каталоги автомобилей из Кореи, Китая и Европы к действующим сайтам.",
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={golos.variable}>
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

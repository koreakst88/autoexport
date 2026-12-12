"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TELEGRAM_CONTACT } from "../data/studio";
import { ArrowUpRight, CloseIcon, MenuIcon, TelegramIcon } from "./icons";

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/auto", label: "Автобизнес" },
  { href: "/projects", label: "Проекты" },
  { href: "/auto#integrations", label: "Интеграция каталогов" },
  { href: "/#contact", label: "Контакты" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="KoreDigital — на главную">
          <img
            src="/koredigital-mark.svg"
            alt=""
            width={28}
            height={34}
            className="brand-mark"
          />
          <span className="brand-name" translate="no">
            KoreDigital
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? "is-current" : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-primary btn-sm header-tg"
            href={TELEGRAM_CONTACT}
            target="_blank"
            rel="noopener noreferrer"
            data-metrica-goal="telegram_contact_open"
          >
            <TelegramIcon />
            <span>Обсудить проект</span>
            <ArrowUpRight />
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню навигации"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          className="drawer-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <div
            id="mobile-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Меню навигации"
          >
            <div className="drawer-top">
              <span className="brand-name" translate="no">
                KoreDigital
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Закрыть меню"
              >
                <CloseIcon />
              </button>
            </div>
            <nav className="drawer-nav" aria-label="Мобильная навигация">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="drawer-footer">
              <a
                className="btn btn-primary drawer-cta"
                href={TELEGRAM_CONTACT}
                target="_blank"
                rel="noopener noreferrer"
                data-metrica-goal="telegram_contact_open"
                onClick={() => setMenuOpen(false)}
              >
                <TelegramIcon />
                <span>Написать в Telegram</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

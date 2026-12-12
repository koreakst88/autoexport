import type { Metadata } from "next";
import Link from "next/link";
import { TELEGRAM_CONTACT } from "../../data/studio";
import { ArrowUpRight, TelegramIcon } from "../icons";
import LeadForm from "../lead-form";
import NichePortfolio from "../niche-portfolio";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Проекты и продукты — KoreDigital",
  description:
    "Портфолио Евгения Кима (KoreDigital): коммерческие сайты, Telegram-приложения и цифровые продукты в нишах автобизнеса, косметики, доставки еды, салонов красоты, туризма и обучения.",
};

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <SiteHeader />

      <main id="main-content">
        <section className="subpage-hero" aria-labelledby="projects-page-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Хлебные крошки">
              <Link href="/">Главная</Link>
              <span aria-hidden="true">/</span>
              <span>Проекты</span>
            </nav>

            <div className="subpage-head">
              <div>
                <h1 id="projects-page-title">Мои проекты и&nbsp;продукты</h1>
                <p className="hero-lead">
                  Здесь собрана часть публичных работ&nbsp;— сайты и&nbsp;Telegram-приложения
                  в&nbsp;разных нишах. Часть клиентских систем и&nbsp;внутренних
                  сервисов работает под&nbsp;NDA.
                </p>
              </div>
              <a className="btn btn-primary" href="#projects-contact">
                <span>Заказать разработку</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section className="section section-compact">
          <div className="container">
            <NichePortfolio />
          </div>
        </section>

        <section id="projects-contact" className="section section-compact contact-section">
          <div className="container contact-layout">
            <div className="contact-copy">
              <h2>Нужен проект в&nbsp;вашей нише?</h2>
              <p className="section-lead">
                Расскажите о&nbsp;задаче&nbsp;— покажу релевантные примеры в&nbsp;личной
                переписке и&nbsp;предложу формат запуска: сайт или Telegram-приложение.
              </p>
              <div className="contact-direct">
                <a
                  className="direct-link"
                  href={TELEGRAM_CONTACT}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-metrica-goal="telegram_contact_open"
                >
                  <TelegramIcon />
                  <span translate="no">@koreakim88</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <LeadForm defaultDirection="Telegram-приложение" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

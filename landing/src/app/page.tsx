import Link from "next/link";
import {
  kimGlowShop,
  automotiveProducts,
  automotiveWebCases,
  catalogSources,
  nicheProjects,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_CONTACT,
  WHATSAPP_NUMBER,
  TELEGRAM_CONTACT,
  TELEGRAM_CHANNEL,
  INSTAGRAM_CONTACT,
  TIKTOK_CONTACT,
  MAX_CONTACT,
} from "../data/studio";
import { ArrowUpRight, TelegramIcon, WhatsAppIcon, InstagramIcon, TikTokIcon, MaxIcon } from "./icons";
import LeadForm from "./lead-form";
import Reviews from "./reviews";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

const telegramApps = nicheProjects.filter((item) => item.kind === "telegram");
const brilsCase = nicheProjects.find((item) => item.id === "brils");

export default function Home() {
  return (
    <div id="top" className="page-shell">
      <SiteHeader />

      <main id="main-content">
        {/* 1. Distilled Product Developer Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">
                Разрабатываю сайты, Telegram-приложения и&nbsp;цифровые продукты
              </h1>
              <p className="hero-lead">
                Делаю интернет-магазины, сайты и Telegram-приложения. Развиваю
                собственные продукты. Для&nbsp;автобизнеса подключаю зарубежные
                каталоги даже к&nbsp;уже работающим сайтам.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#contact">
                  <span>Обсудить проект</span>
                  <ArrowUpRight />
                </a>
                <Link className="btn btn-secondary" href="/projects">
                  <span>Смотреть проекты</span>
                  <ArrowUpRight />
                </Link>
              </div>
            </div>

            <a className="hero-showcase" href={kimGlowShop.href} target="_blank" rel="noopener noreferrer" aria-label="Открыть интернет-магазин KimGlowShop">
              <div className="hero-browser">
                <div className="browser-bar" aria-hidden="true">
                  <span className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="browser-url" translate="no">
                    {kimGlowShop.domain}
                  </span>
                </div>
                <img
                  src={kimGlowShop.image}
                  alt="Интернет-магазин KimGlowShop"
                  width={1440}
                  height={900}
                  fetchPriority="high"
                />
              </div>

              <div className="hero-feature-name">
                <strong translate="no">KimGlowShop</strong>
                <span>Интернет-магазин <ArrowUpRight /></span>
              </div>
              <div className="hero-phone">
                <img
                  src="/work/kimglowshop-mobile.jpg"
                  alt="Мобильная версия KimGlowShop"
                  width={780}
                  height={1568}
                  fetchPriority="high"
                />
              </div>
            </a>
          </div>
        </section>

        {/* 2. Automotive Direction Preview -> /auto */}
        <section className="section section-compact" aria-labelledby="home-auto-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy">
                <h2 id="home-auto-title">Автобизнес и&nbsp;продукты AutoExport</h2>
              </div>
              <Link className="text-action" href="/auto">
                <span>Весь раздел «Автобизнес»</span>
                <ArrowUpRight />
              </Link>
            </div>

            <div className="auto-web-grid">
              {automotiveWebCases.map((item) => (
                <a
                  key={item.id}
                  className="case-card case-card-link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="mockup-stage mockup-stage-browser">
                    <div className="browser-frame">
                      <div className="browser-bar" aria-hidden="true">
                        <span className="browser-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="browser-url" translate="no">
                          {item.domain}
                        </span>
                      </div>
                      <img
                        src={item.image}
                        alt={`Сайт ${item.name}`}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="case-body case-body-compact">
                    <div className="case-meta">
                      <span className="meta-niche">{item.niche}</span>
                      <span className="meta-format">{item.region}</span>
                    </div>
                    <div className="case-title-row">
                      <h3 translate="no">{item.name}</h3>
                      <ArrowUpRight className="case-arrow" />
                    </div>
                    <p>{item.summary}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="products-strip" aria-label="Собственные продукты KoreDigital">
              {automotiveProducts.map((product) => (
                <a
                  key={product.id}
                  className="product-pill-card"
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-metrica-goal={product.metricaGoal}
                >
                  <div>
                    <span className="meta-format">{product.format}</span>
                    <strong translate="no">{product.name}</strong>
                  </div>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Compact Dark Band: Catalog Integration */}
        <section
          id="integrations"
          className="section section-compact integrations-band"
          aria-labelledby="integrations-title"
        >
          <div className="container integrations-layout">
            <div className="integrations-intro">
              <h2 id="integrations-title">
                Уже есть сайт? Подключу каталоги без&nbsp;переделки
              </h2>
              <p className="integrations-lead">
                Не нужно платить за&nbsp;новый сайт&nbsp;— встрою зарубежные базы
                с&nbsp;переводом на&nbsp;русский, фильтрами и&nbsp;вашей формулой расчёта.
              </p>
              <div className="integrations-actions">
                <a className="btn btn-light" href="#contact">
                  <span>Подключить каталог</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="sources-grid" role="list">
              {catalogSources.map((source, index) => (
                <div
                  className={`source-tile ${
                    index === catalogSources.length - 1 ? "source-tile-wide" : ""
                  }`}
                  key={source.id}
                  role="listitem"
                >
                  <div className="source-title">
                    <h3>{source.region}</h3>
                    <span className="source-meta" translate="no">
                      {source.sources}
                    </span>
                  </div>
                  <p>{source.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Compact Shelf of Telegram Apps & Other Niches -> /projects */}
        <section className="section section-compact works-section" aria-labelledby="home-works-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy">
                <h2 id="home-works-title">Telegram-приложения и&nbsp;другие ниши</h2>
                <p className="section-lead">
                  Лишь часть моих публичных работ&nbsp;— остальные проекты работают под&nbsp;NDA.
                </p>
              </div>
              <Link className="text-action" href="/projects">
                <span>Все проекты</span>
                <ArrowUpRight />
              </Link>
            </div>

            <div className="phone-shelf">
              {telegramApps.map((app) => (
                <a
                  key={app.id}
                  className="phone-card phone-card-link"
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-metrica-goal="product_telegram_open"
                >
                  <div className="phone-bezel">
                    <img
                      src={app.image}
                      alt={`Экран Telegram-приложения ${app.name}`}
                      width={app.width}
                      height={app.height}
                      loading="lazy"
                    />
                  </div>
                  <div className="phone-card-meta">
                    <span className="meta-niche">{app.niche}</span>
                    <div className="case-title-row">
                      <h3 translate="no">{app.name}</h3>
                      <ArrowUpRight className="case-arrow" />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {brilsCase ? (
              <a
                className="niche-web-banner"
                href={brilsCase.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="niche-web-thumb">
                  <img
                    src={brilsCase.image}
                    alt={`Сайт ${brilsCase.name}`}
                    width={brilsCase.width}
                    height={brilsCase.height}
                    loading="lazy"
                  />
                </div>
                <div className="niche-web-info">
                  <span className="meta-niche">
                    {brilsCase.niche} · {brilsCase.formatLabel}
                  </span>
                  <h3 translate="no">{brilsCase.name}</h3>
                  <p>{brilsCase.summary}</p>
                </div>
                <span className="niche-web-cta">
                  <span>Открыть сайт</span>
                  <ArrowUpRight />
                </span>
              </a>
            ) : null}
          </div>
        </section>

        {/* 5. Reviews (with real voice review) */}
        <Reviews />

        {/* 6. Contact / Lead Form */}
        <section id="contact" className="section section-compact contact-section" aria-labelledby="contact-title">
          <div className="container contact-layout">
            <div className="contact-copy">
              <h2 id="contact-title">Обсудим ваш проект</h2>
              <p className="section-lead">
                Опишите задачу в&nbsp;паре строк&nbsp;— я посмотрю, отвечу лично
                и&nbsp;предложу, как лучше запустить продукт или интеграцию.
              </p>

              <div className="contact-direct">
                <div className="contact-group" aria-labelledby="contact-methods-title">
                  <h3 className="contact-group-title" id="contact-methods-title">Связаться со мной</h3>
                  <a className="direct-link" href={TELEGRAM_CONTACT} target="_blank" rel="noopener noreferrer" aria-label="Написать в Telegram: @koreakim88" data-metrica-goal="telegram_contact_open">
                    <TelegramIcon />
                    <span translate="no">@koreakim88</span>
                    <ArrowUpRight />
                  </a>
                  <a className="direct-link" href={`tel:${CONTACT_PHONE}`} aria-label={`Мобильный телефон: ${CONTACT_PHONE_DISPLAY}`}>
                    <span><small>Мобильный телефон · Корея</small>{CONTACT_PHONE_DISPLAY}</span>
                    <ArrowUpRight />
                  </a>
                  <a className="direct-link direct-link-whatsapp" href={WHATSAPP_CONTACT} target="_blank" rel="noopener noreferrer" aria-label={`Написать в WhatsApp: ${WHATSAPP_NUMBER}`}>
                    <WhatsAppIcon />
                    <span>{WHATSAPP_NUMBER}</span>
                    <ArrowUpRight />
                  </a>
                  <a className="direct-link" href={MAX_CONTACT} target="_blank" rel="noopener noreferrer" aria-label="Открыть профиль в MAX">
                    <MaxIcon />
                    <span>MAX</span>
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="contact-group" aria-labelledby="social-links-title">
                  <h3 className="contact-group-title" id="social-links-title">Мои соцсети</h3>
                  <a className="direct-link" href={TELEGRAM_CHANNEL} target="_blank" rel="noopener noreferrer" aria-label="Открыть Telegram-канал KoreDigital">
                    <TelegramIcon />
                    <span translate="no">@koredigital</span>
                    <ArrowUpRight />
                  </a>
                  <a className="direct-link" href={INSTAGRAM_CONTACT} target="_blank" rel="noopener noreferrer" aria-label="Instagram KoreDigital">
                    <InstagramIcon />
                    <span translate="no">@koredigital88</span>
                    <ArrowUpRight />
                  </a>
                  <a className="direct-link" href={TIKTOK_CONTACT} target="_blank" rel="noopener noreferrer" aria-label="TikTok KoreDigital">
                    <TikTokIcon />
                    <span translate="no">@koredigital</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>

            <LeadForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

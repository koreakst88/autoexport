import type { Metadata } from "next";
import Link from "next/link";
import {
  automotiveProducts,
  automotiveWebCases,
  catalogSources,
  TELEGRAM_CONTACT,
} from "../../data/studio";
import { ArrowUpRight, TelegramIcon } from "../icons";
import LeadForm from "../lead-form";
import PreviewModal from "../preview-modal";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

export const metadata: Metadata = {
  title: "Автобизнес, каталоги и продукты AutoExport — KoreDigital",
  description:
    "Сайты для автоподбора (Честный пригон, Livitek Avto), собственные Telegram-приложения AutoExport Radar и Калькулятор, а также интеграция зарубежных каталогов в готовые сайты.",
};

export default function AutoPage() {
  return (
    <div className="page-shell">
      <SiteHeader />

      <main id="main-content">
        <section className="subpage-hero" aria-labelledby="auto-page-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Хлебные крошки">
              <Link href="/">Главная</Link>
              <span aria-hidden="true">/</span>
              <span>Автобизнес</span>
            </nav>

            <div className="subpage-head">
              <div>
                <h1 id="auto-page-title">
                  Автомобильная ниша: сайты, продукты и&nbsp;интеграция каталогов
                </h1>
                <p className="hero-lead">
                  Разрабатываю платформы автоподбора под&nbsp;ключ, развиваю собственные
                  Telegram-приложения <span translate="no">AutoExport</span> и&nbsp;подключаю
                  каталоги Кореи, Европы и&nbsp;Китая к&nbsp;уже существующим сайтам.
                </p>
              </div>
              <a className="btn btn-primary" href="#auto-contact">
                <span>Обсудить задачу</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        {/* Client Web Platforms */}
        <section className="section section-compact" aria-labelledby="auto-cases-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy">
                <h2 id="auto-cases-title">Реализованные платформы</h2>
                <p className="section-lead">
                  Боевые сайты с&nbsp;каталогами, фильтрацией, выбором валюты
                  и&nbsp;приёмом заявок.
                </p>
              </div>
            </div>

            <div className="auto-web-grid">
              {automotiveWebCases.map((item) => (
                <article className="case-card" key={item.id}>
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
                        alt={`Скриншот сайта ${item.name}`}
                        width={item.width}
                        height={item.height}
                      />
                    </div>
                  </div>
                  <div className="case-body">
                    <div className="case-meta">
                      <span className="meta-niche">{item.niche}</span>
                      <span className="meta-format">{item.region}</span>
                    </div>
                    <h3 translate="no">{item.name}</h3>
                    <p>{item.summary}</p>
                    <ul className="case-tags">
                      {item.highlights.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="case-footer">
                      <a
                        className="case-link"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Открыть сайт</span>
                        <ArrowUpRight />
                      </a>
                      <PreviewModal
                        src={item.image}
                        title={item.name}
                        subtitle={item.domain}
                        href={item.href}
                        ctaLabel="Открыть сайт"
                        width={item.width}
                        height={item.height}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Own Products — Clean Phone & Browser Presentation without empty boxes */}
        <section className="section section-compact products-section" aria-labelledby="auto-products-title">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy">
                <h2 id="auto-products-title">Мои продукты для&nbsp;автобизнеса</h2>
                <p className="section-lead">
                  Готовые инструменты, которыми можно пользоваться сразу или
                  адаптировать под&nbsp;бренд вашей компании.
                </p>
              </div>
              <a
                className="text-action"
                href="https://t.me/autoexport_test_bot"
                target="_blank"
                rel="noopener noreferrer"
                data-metrica-goal="product_telegram_open"
              >
                <span>Демо-каталог в Telegram</span>
                <ArrowUpRight />
              </a>
            </div>

            <div className="auto-products-grid">
              {automotiveProducts.map((product) => (
                <article
                  className={`auto-product-card ${
                    product.mobile ? "auto-product-mobile" : "auto-product-web"
                  }`}
                  key={product.id}
                >
                  <div className="auto-product-copy">
                    <span className="meta-niche">{product.format}</span>
                    <h3 translate="no">{product.name}</h3>
                    <p>{product.summary}</p>
                    <div className="case-footer">
                      <a
                        className="case-link"
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-metrica-goal={product.metricaGoal}
                      >
                        <span>{product.cta}</span>
                        <ArrowUpRight />
                      </a>
                      <PreviewModal
                        src={product.image}
                        title={product.name}
                        subtitle={product.format}
                        href={product.href}
                        ctaLabel={product.cta}
                        width={product.width}
                        height={product.height}
                        mobile={product.mobile}
                      />
                    </div>
                  </div>

                  <div className="auto-product-visual">
                    {product.mobile ? (
                      <div className="phone-bezel phone-bezel-cropped">
                        <img
                          src={product.image}
                          alt={`Экран продукта ${product.name}`}
                          width={product.width}
                          height={product.height}
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="browser-frame">
                        <div className="browser-bar" aria-hidden="true">
                          <span className="browser-dots">
                            <i />
                            <i />
                            <i />
                          </span>
                          <span className="browser-url" translate="no">
                            autoexport-showcase.vercel.app
                          </span>
                        </div>
                        <img
                          src={product.image}
                          alt={`Экран продукта ${product.name}`}
                          width={product.width}
                          height={product.height}
                          loading="lazy"
                        />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Catalog Integration Band */}
        <section
          id="integrations"
          className="section section-compact integrations-band"
          aria-labelledby="auto-integrations-title"
        >
          <div className="container integrations-layout">
            <div className="integrations-intro">
              <h2 id="auto-integrations-title">
                Уже есть сайт? Не&nbsp;переплачивайте за&nbsp;новый
              </h2>
              <p className="integrations-lead">
                Подключу готовые зарубежные каталоги напрямую к&nbsp;вашему
                текущему сайту или Telegram-приложению&nbsp;— с&nbsp;переводом
                на&nbsp;русский, фильтрами и&nbsp;расчётом стоимости.
              </p>
              <div className="integrations-actions">
                <a className="btn btn-light" href="#auto-contact">
                  <span>Подключить каталог к моему сайту</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <div className="sources-list" role="list">
              {catalogSources.map((source) => (
                <div className="source-row" key={source.id} role="listitem">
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

        {/* Contact */}
        <section id="auto-contact" className="section section-compact contact-section">
          <div className="container contact-layout">
            <div className="contact-copy">
              <h2>Подключу каталог или&nbsp;соберу платформу</h2>
              <p className="section-lead">
                Напишите, какие страны и&nbsp;источники нужны и&nbsp;есть&nbsp;ли
                у&nbsp;вас уже работающий сайт. Предложу оптимальный вариант запуска.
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

            <LeadForm defaultDirection="Интеграция каталога на мой сайт" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

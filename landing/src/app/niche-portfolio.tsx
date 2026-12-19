"use client";

import { useState } from "react";
import {
  kimGlowShop,
  automotiveProducts,
  automotiveWebCases,
  nicheProjects,
} from "../data/studio";
import { ArrowUpRight } from "./icons";
import PreviewModal from "./preview-modal";

type FilterKind = "all" | "web" | "telegram";

interface UnifiedWeb {
  id: string;
  name: string;
  niche: string;
  domain: string;
  href: string;
  image: string;
  width: number;
  height: number;
  summary: string;
}

interface UnifiedTelegram {
  id: string;
  name: string;
  niche: string;
  href: string;
  image: string;
  width: number;
  height: number;
  summary: string;
}

const allWebProjects: readonly UnifiedWeb[] = [
  kimGlowShop,
  ...automotiveWebCases.map((c) => ({
    id: c.id,
    name: c.name,
    niche: c.niche,
    domain: c.domain,
    href: c.href,
    image: c.image,
    width: c.width,
    height: c.height,
    summary: c.summary,
  })),
  ...nicheProjects
    .filter((p) => p.kind === "web")
    .map((p) => ({
      id: p.id,
      name: p.name,
      niche: `${p.niche} · Сайт`,
      domain: p.domain,
      href: p.href,
      image: p.image,
      width: p.width,
      height: p.height,
      summary: p.summary,
    })),
];

const allTelegramApps: readonly UnifiedTelegram[] = [
  ...nicheProjects
    .filter((p) => p.kind === "telegram")
    .map((p) => ({
      id: p.id,
      name: p.name,
      niche: p.niche,
      href: p.href,
      image: p.image,
      width: p.width,
      height: p.height,
      summary: p.summary,
    })),
  ...automotiveProducts
    .filter((p) => p.mobile)
    .map((p) => ({
      id: p.id,
      name: p.name,
      niche: "Автобизнес · Продукт",
      href: p.href,
      image: p.image,
      width: p.width,
      height: p.height,
      summary: p.summary,
    })),
];

const filters: readonly { id: FilterKind; label: string; count: number }[] = [
  { id: "all", label: "Все проекты", count: allWebProjects.length + allTelegramApps.length },
  { id: "web", label: "Сайты", count: allWebProjects.length },
  { id: "telegram", label: "Telegram-приложения", count: allTelegramApps.length },
];

export default function NichePortfolio() {
  const [filter, setFilter] = useState<FilterKind>("all");

  const showWeb = filter === "all" || filter === "web";
  const showTelegram = filter === "all" || filter === "telegram";

  return (
    <div className="portfolio-catalog">
      <div className="filter-bar" role="tablist" aria-label="Фильтр проектов по формату">
        {filters.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`filter-pill ${selected ? "is-active" : ""}`}
              onClick={() => setFilter(item.id)}
            >
              <span>{item.label}</span>
              <span className="filter-count">{item.count}</span>
            </button>
          );
        })}
      </div>

      {showWeb ? (
        <div className="catalog-group">
          <h2 className="catalog-group-title">Сайты и&nbsp;веб-платформы</h2>
          <div className="web-gallery-grid">
            {allWebProjects.map((project) => (
              <article className="case-card" key={project.id}>
                <div className="mockup-stage mockup-stage-browser">
                  <div className="browser-frame">
                    <div className="browser-bar" aria-hidden="true">
                      <span className="browser-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="browser-url" translate="no">
                        {project.domain}
                      </span>
                    </div>
                    <img
                      src={project.image}
                      alt={`Экран сайта ${project.name}`}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="case-body case-body-compact">
                  <span className="meta-niche">{project.niche}</span>
                  <h3 translate="no">{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="case-footer">
                    <a
                      className="case-link"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Открыть сайт</span>
                      <ArrowUpRight />
                    </a>
                    <PreviewModal
                      src={project.image}
                      title={project.name}
                      subtitle={project.domain}
                      href={project.href}
                      ctaLabel="Открыть сайт"
                      width={project.width}
                      height={project.height}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {showTelegram ? (
        <div className="catalog-group">
          <h2 className="catalog-group-title">Telegram-приложения</h2>
          <div className="phone-shelf phone-shelf-3">
            {allTelegramApps.map((app) => (
              <article className="phone-card" key={app.id}>
                <a
                  className="phone-device-link"
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-metrica-goal="product_telegram_open"
                  aria-label={`Открыть Telegram-приложение ${app.name}`}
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
                </a>

                <div className="phone-card-meta">
                  <span className="meta-niche">{app.niche}</span>
                  <h3 translate="no">{app.name}</h3>
                  <p className="phone-card-desc">{app.summary}</p>
                  <div className="phone-card-actions">
                    <a
                      className="case-link"
                      href={app.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-metrica-goal="product_telegram_open"
                    >
                      <span>Открыть в Telegram</span>
                      <ArrowUpRight />
                    </a>
                    <PreviewModal
                      src={app.image}
                      title={app.name}
                      subtitle={`${app.niche} · Telegram-приложение`}
                      href={app.href}
                      ctaLabel="Открыть в Telegram"
                      width={app.width}
                      height={app.height}
                      mobile
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

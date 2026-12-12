"use client";

import { leadDirections } from "../data/studio";
import { ArrowUpRight, TelegramIcon } from "./icons";
import { trackMetricaGoal } from "./metrica";

const telegramRecipient = "koreakim88";

export default function LeadForm({
  defaultDirection = leadDirections[0],
}: {
  defaultDirection?: (typeof leadDirections)[number];
}) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const product = String(formData.get("product") ?? "").trim();
    const brief = String(formData.get("brief") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();

    const message = [
      "Здравствуйте, Евгений! Хочу обсудить задачу.",
      `Направление: ${product}`,
      company ? `Компания / проект: ${company}` : "",
      brief ? `Задача: ${brief}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    trackMetricaGoal("lead_draft_requested");
    window.open(
      `https://t.me/${telegramRecipient}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <fieldset className="direction-picker">
        <legend>Что планируете запустить?</legend>
        <div className="direction-options">
          {leadDirections.map((option) => (
            <label key={option} className="direction-chip">
              <input
                type="radio"
                name="product"
                value={option}
                defaultChecked={option === defaultDirection}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-field">
        <label htmlFor="lead-company">
          Компания или проект <span className="field-optional">необязательно</span>
        </label>
        <input
          id="lead-company"
          className="ym-disable-keys"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Например, автосалон, бренд или студия…"
        />
      </div>

      <div className="form-field">
        <label htmlFor="lead-brief">
          Коротко о задаче <span className="field-optional">необязательно</span>
        </label>
        <textarea
          id="lead-brief"
          className="ym-disable-keys"
          name="brief"
          rows={3}
          placeholder="Нужен сайт с каталогом, Telegram-приложение или подключение каталога к текущему сайту…"
        />
      </div>

      <button className="btn btn-primary lead-submit" type="submit">
        <TelegramIcon />
        <span>Отправить задачу в Telegram</span>
        <ArrowUpRight />
      </button>

      <p className="lead-caption">
        Откроется чат в Telegram с уже заполненным черновиком сообщения.
      </p>
    </form>
  );
}

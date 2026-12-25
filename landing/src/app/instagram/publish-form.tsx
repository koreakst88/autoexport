"use client";

import { useState, type FormEvent } from "react";
import styles from "./instagram.module.css";

export function PublishForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const kind = values.get("kind") === "reel" ? "Reel" : "фото";
    if (!window.confirm(`Опубликовать ${kind} в Instagram @koredigital88 сейчас?`)) return;

    setBusy(true);
    setMessage("Отправляю публикацию в Meta…");
    try {
      const response = await fetch("/api/instagram/publish", { method: "POST", body: values });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "Публикация не завершилась.");
      form.reset();
      setMessage("Опубликовано в Instagram.");
      window.location.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Не удалось опубликовать.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={styles.publisher} aria-labelledby="publish-heading">
      <div className={styles.eyebrow}>PUBLISH</div>
      <h2 id="publish-heading">Новая публикация</h2>
      <p>Нужна публичная HTTPS-ссылка на JPEG или MP4: Instagram должен иметь возможность скачать файл.</p>
      <form className={styles.publishForm} onSubmit={submit}>
        <label>Формат
          <select name="kind" defaultValue="image">
            <option value="image">Фото в ленту</option>
            <option value="reel">Reel (MP4)</option>
          </select>
        </label>
        <label>Публичная ссылка на файл
          <input name="mediaUrl" type="url" placeholder="https://…/photo.jpg или video.mp4" required />
        </label>
        <label>Подпись
          <textarea name="caption" rows={4} maxLength={2200} placeholder="Текст публикации и хэштеги" />
        </label>
        <button className={styles.primary} type="submit" disabled={busy}>{busy ? "Публикую…" : "Опубликовать в Instagram"}</button>
      </form>
      {message && <p className={styles.notice} role="status">{message}</p>}
    </section>
  );
}

"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "./instagram.module.css";

type ScheduledJob = { id: string; scheduledAt: string; kind: string; caption: string; status: string; error?: string | null };

export function PublishForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [jobs, setJobs] = useState<ScheduledJob[]>([]);

  async function loadJobs() {
    try {
      const response = await fetch("/api/instagram/schedule", { cache: "no-store" });
      const result = await response.json() as { jobs?: ScheduledJob[] };
      if (response.ok) setJobs(result.jobs ?? []);
    } catch { /* the publishing form remains available if schedule storage is offline */ }
  }

  useEffect(() => { void loadJobs(); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const selectedKind = String(values.get("kind") ?? "image");
    const kind = ({ image: "фото", reel: "Reel", "story-image": "Story с фото", "story-video": "Story с видео" } as Record<string, string>)[selectedKind] || "публикацию";
    const isScheduled = Boolean(scheduledAt);
    const scheduledDate = isScheduled ? new Date(scheduledAt) : null;
    if (isScheduled && (!scheduledDate || !Number.isFinite(scheduledDate.getTime()))) return;
    const confirmed = isScheduled
      ? window.confirm(`Добавить ${kind} в расписание на ${scheduledDate?.toLocaleString("ru-RU")}?`)
      : window.confirm(`Опубликовать ${kind} в Instagram @koredigital88 сейчас?`);
    if (!confirmed) return;

    setBusy(true);
    setMessage("Отправляю публикацию в Meta…");
    try {
      const response = isScheduled
        ? await fetch("/api/instagram/schedule", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ kind: selectedKind, mediaUrl: values.get("mediaUrl"), caption: values.get("caption"), scheduledAt: scheduledDate?.toISOString() }),
          })
        : await fetch("/api/instagram/publish", { method: "POST", body: values });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || (!isScheduled && !result.ok)) throw new Error(result.error || "Действие не завершилось.");
      form.reset();
      setScheduledAt("");
      setMessage(isScheduled ? "Публикация добавлена в расписание." : "Опубликовано в Instagram.");
      if (isScheduled) await loadJobs();
      else window.location.reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Не удалось опубликовать.");
    } finally {
      setBusy(false);
    }
  }

  async function cancelJob(id: string) {
    if (!window.confirm("Отменить эту публикацию в расписании?")) return;
    setBusy(true);
    try {
      const response = await fetch("/api/instagram/schedule", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ id }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Не удалось отменить расписание.");
      setMessage("Публикация удалена из расписания.");
      await loadJobs();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Не удалось отменить расписание.");
    } finally { setBusy(false); }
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
            <option value="story-image">Story с фото (JPEG)</option>
            <option value="story-video">Story с видео (MP4)</option>
          </select>
        </label>
        <label>Публичная ссылка на файл
          <input name="mediaUrl" type="url" placeholder="https://…/photo.jpg или video.mp4" required />
        </label>
        <label>Подпись
          <textarea name="caption" rows={4} maxLength={2200} placeholder="Текст публикации и хэштеги" />
        </label>
        <label>Опубликовать сейчас или запланировать
          <input type="datetime-local" value={scheduledAt} onChange={(event) => setScheduledAt(event.target.value)} />
        </label>
        <button className={styles.primary} type="submit" disabled={busy}>{busy ? "Обрабатываю…" : scheduledAt ? "Запланировать публикацию" : "Опубликовать в Instagram"}</button>
      </form>
      {message && <p className={styles.notice} role="status">{message}</p>}
      <div className={styles.scheduleList}>
        <div className={styles.scheduleHeading}><h3>Расписание</h3><button type="button" onClick={() => void loadJobs()}>Обновить</button></div>
        {!jobs.length ? <p className={styles.commentHint}>Запланированных публикаций пока нет.</p> : jobs.map((job) => <article key={job.id} className={styles.scheduledJob}>
          <div><strong>{new Date(job.scheduledAt).toLocaleString("ru-RU")}</strong><span>{job.kind} · {job.status === "scheduled" ? "ожидает" : job.status === "processing" ? "публикуется" : "ошибка"}</span>{job.error && <p>{job.error}</p>}</div>
          {job.status === "scheduled" && <button type="button" disabled={busy} onClick={() => void cancelJob(job.id)}>Отменить</button>}
        </article>)}
      </div>
    </section>
  );
}

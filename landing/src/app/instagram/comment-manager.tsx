"use client";

import { useState } from "react";
import styles from "./instagram.module.css";

type Comment = { id: string; text?: string; username?: string; timestamp?: string; like_count?: number; hidden?: boolean };

export function CommentManager({ mediaId }: { mediaId: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [error, setError] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/instagram/comments?mediaId=${encodeURIComponent(mediaId)}`, { cache: "no-store" });
      const result = await response.json() as { comments?: Comment[]; error?: string };
      if (!response.ok) throw new Error(result.error || "Не удалось загрузить комментарии.");
      setComments(result.comments ?? []);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Не удалось загрузить комментарии.");
    } finally { setLoading(false); }
  }

  async function act(commentId: string, action: "reply" | "hide" | "delete", hidden?: boolean) {
    if (action === "delete" && !window.confirm("Удалить этот комментарий в Instagram?")) return;
    setBusyId(commentId);
    setError("");
    try {
      const response = await fetch("/api/instagram/comments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ commentId, action, hidden, message: drafts[commentId] }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Meta не выполнила действие.");
      if (action === "delete") setComments((items) => items.filter((item) => item.id !== commentId));
      else await load();
      if (action === "reply") setDrafts((items) => ({ ...items, [commentId]: "" }));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Meta не выполнила действие.");
    } finally { setBusyId(""); }
  }

  return <div className={styles.commentManager}>
    <button className={styles.commentToggle} type="button" onClick={() => {
      if (!open) void load();
      setOpen(!open);
    }}>{open ? "Скрыть комментарии" : "Управлять комментариями"}</button>
    {open && <div className={styles.commentsPanel}>
      {loading && <p className={styles.commentHint}>Загружаю комментарии из Meta…</p>}
      {error && <p className={styles.commentError} role="status">{error}</p>}
      {!loading && !error && comments.length === 0 && <p className={styles.commentHint}>Комментариев не найдено.</p>}
      {comments.map((comment) => <article className={styles.comment} key={comment.id}>
        <div className={styles.commentHeader}><strong>@{comment.username || "пользователь"}</strong><span>{comment.timestamp ? new Date(comment.timestamp).toLocaleString("ru-RU") : ""}</span></div>
        <p>{comment.text || ""}</p>
        <div className={styles.commentActions}>
          <button type="button" disabled={busyId === comment.id} onClick={() => void act(comment.id, "hide", !comment.hidden)}>{comment.hidden ? "Показать" : "Скрыть"}</button>
          <button type="button" disabled={busyId === comment.id} onClick={() => void act(comment.id, "delete")}>Удалить</button>
        </div>
        <form className={styles.replyForm} onSubmit={(event) => { event.preventDefault(); void act(comment.id, "reply"); }}>
          <input aria-label="Ответ на комментарий" value={drafts[comment.id] ?? ""} onChange={(event) => setDrafts((items) => ({ ...items, [comment.id]: event.target.value }))} placeholder="Ответить в Instagram…" maxLength={1000} />
          <button type="submit" disabled={busyId === comment.id || !(drafts[comment.id] ?? "").trim()}>{busyId === comment.id ? "…" : "Ответить"}</button>
        </form>
      </article>)}
    </div>}
  </div>;
}

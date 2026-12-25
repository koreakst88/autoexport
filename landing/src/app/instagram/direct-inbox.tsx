"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "./instagram.module.css";

type Person = { id: string; username?: string; name?: string };
type Message = { id: string; message?: string; created_time?: string; from?: Person; to?: { data?: Person[] } };
type Conversation = { id: string; updated_time?: string; participants?: { data?: Person[] }; unread_count?: number; messages?: { data?: Message[] } };

export function DirectInbox({ enabled, ownAccountId }: { enabled: boolean; ownAccountId: string }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [thread, setThread] = useState<Message[]>([]);
  const [reply, setReply] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadConversations() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/instagram/messages", { cache: "no-store" });
      const result = await response.json() as { conversations?: Conversation[]; error?: string };
      if (!response.ok) throw new Error(result.error || "Не удалось загрузить Direct.");
      setConversations(result.conversations ?? []);
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Не удалось загрузить Direct."); }
    finally { setBusy(false); }
  }

  useEffect(() => { if (enabled) void loadConversations(); }, [enabled]);

  async function openConversation(conversation: Conversation) {
    setSelected(conversation); setBusy(true); setError("");
    try {
      const response = await fetch(`/api/instagram/messages?conversationId=${encodeURIComponent(conversation.id)}`, { cache: "no-store" });
      const result = await response.json() as { conversation?: Conversation; error?: string };
      if (!response.ok || !result.conversation) throw new Error(result.error || "Не удалось загрузить диалог.");
      const current = result.conversation;
      const items = current.messages?.data ?? [];
      setThread(items);
      const inbound = items.find((item) => item.from?.id && item.from.id !== ownAccountId);
      const other = current.participants?.data?.find((person) => person.id !== ownAccountId && person.id);
      setRecipientId(inbound?.from?.id || other?.id || "");
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Не удалось загрузить диалог."); }
    finally { setBusy(false); }
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recipientId || !reply.trim()) return;
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/instagram/messages", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ recipientId, message: reply.trim() }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Не удалось отправить сообщение.");
      setReply("");
      if (selected) await openConversation(selected);
    } catch (caught) { setError(caught instanceof Error ? caught.message : "Не удалось отправить сообщение."); }
    finally { setBusy(false); }
  }

  return <section className={styles.directSection}>
    <div className={styles.directHeader}><div><div className={styles.eyebrow}>MESSAGES</div><h2>Instagram Direct</h2></div>{enabled && <button type="button" onClick={() => void loadConversations()} disabled={busy}>Обновить</button>}</div>
    {!enabled ? <p className={styles.notice}>Подключи Facebook Page, связанную с Instagram, через кнопку входа в Meta, чтобы включить Direct.</p> : <div className={styles.directLayout}>
      <div className={styles.conversationList}>
        {conversations.length === 0 && <p className={styles.commentHint}>{busy ? "Загружаю диалоги…" : "Диалоги не найдены."}</p>}
        {conversations.map((conversation) => {
          const participants = conversation.participants?.data ?? [];
          const person = participants.find((item) => item.id !== ownAccountId);
          return <button className={selected?.id === conversation.id ? styles.conversationActive : styles.conversation} key={conversation.id} type="button" onClick={() => void openConversation(conversation)}>
            <strong>{person?.username ? `@${person.username}` : person?.name || "Диалог"}</strong>
            <span>{conversation.updated_time ? new Date(conversation.updated_time).toLocaleString("ru-RU") : ""}{conversation.unread_count ? ` · ${conversation.unread_count} новых` : ""}</span>
          </button>;
        })}
      </div>
      <div className={styles.threadPanel}>
        {!selected ? <p className={styles.commentHint}>Выбери диалог, чтобы прочитать сообщения.</p> : <>
          <div className={styles.threadMessages}>{thread.map((item) => <article className={item.from?.id === ownAccountId ? styles.outgoingMessage : styles.incomingMessage} key={item.id}>
            <p>{item.message || "Вложение или неподдерживаемый тип сообщения"}</p><time>{item.created_time ? new Date(item.created_time).toLocaleString("ru-RU") : ""}</time>
          </article>)}</div>
          {recipientId ? <form className={styles.replyForm} onSubmit={send}><input aria-label="Ответ в Direct" value={reply} maxLength={1000} onChange={(event) => setReply(event.target.value)} placeholder="Ответить в Direct…"/><button type="submit" disabled={busy || !reply.trim()}>Отправить</button></form> : <p className={styles.commentHint}>Не удалось определить получателя ответа из сообщений этого диалога.</p>}
        </>}
      </div>
    </div>}
    {error && <p className={styles.commentError} role="status">{error}</p>}
  </section>;
}

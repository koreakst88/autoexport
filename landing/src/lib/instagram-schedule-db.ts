import { neon } from "@neondatabase/serverless";

export function getScheduleSql() {
  const databaseUrl = process.env.INSTAGRAM_DB_DATABASE_URL || process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("Instagram scheduling database is not connected to this deployment.");
  return neon(databaseUrl);
}

export async function ensureScheduleTable() {
  const sql = getScheduleSql();
  await sql`CREATE TABLE IF NOT EXISTS instagram_scheduled_posts (
    id text PRIMARY KEY,
    account_id text NOT NULL,
    scheduled_at timestamptz NOT NULL,
    kind text NOT NULL CHECK (kind IN ('image', 'reel', 'story-image', 'story-video')),
    media_url text NOT NULL,
    caption text NOT NULL DEFAULT '',
    session_blob text NOT NULL,
    status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'processing', 'published', 'failed', 'cancelled')),
    published_media_id text,
    error_message text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS instagram_scheduled_posts_due_idx ON instagram_scheduled_posts (scheduled_at) WHERE status = 'scheduled'`;
  return sql;
}

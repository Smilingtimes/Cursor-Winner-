import { neon } from '@neondatabase/serverless'

const url = process.env.NETLIFY_DATABASE_URL || process.env.DATABASE_URL

let schemaReady = false

export function hasDb(): boolean {
  return !!url
}

export function getSql() {
  if (!url) throw new Error('NETLIFY_DATABASE_URL not configured')
  return neon(url)
}

/** Create the saved_businesses table on first use (idempotent). */
export async function ensureSchema() {
  if (schemaReady) return
  const sql = getSql()
  await sql`create table if not exists saved_businesses (
    id text primary key,
    owner_id text not null,
    name text not null,
    location text,
    decision text,
    saved_at timestamptz not null default now(),
    intake jsonb not null,
    report jsonb not null
  )`
  await sql`create index if not exists idx_saved_owner on saved_businesses(owner_id)`
  schemaReady = true
}

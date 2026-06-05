import type { Handler } from '@netlify/functions'
import { ensureSchema, getSql } from './_shared/db'

function json(statusCode: number, body: unknown) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
}

interface Row {
  id: string
  name: string
  location: string | null
  decision: string | null
  saved_at: string
  intake?: unknown
  report?: unknown
}

function mapMeta(r: Row) {
  return {
    id: r.id,
    name: r.name,
    location: r.location ?? '',
    decision: r.decision ?? '',
    savedAt: r.saved_at,
  }
}

export const handler: Handler = async (event) => {
  try {
    await ensureSchema()
    const sql = getSql()
    const method = event.httpMethod
    const ownerId = event.queryStringParameters?.ownerId ?? ''
    const id = event.queryStringParameters?.id

    if (method === 'GET') {
      if (!ownerId) return json(400, { error: 'ownerId required' })
      if (id) {
        const rows = (await sql`
          select id, name, location, decision, saved_at, intake, report
          from saved_businesses where id = ${id} and owner_id = ${ownerId} limit 1
        `) as Row[]
        const r = rows[0]
        return json(200, {
          business: r
            ? { ...mapMeta(r), intake: r.intake, report: r.report }
            : null,
        })
      }
      const rows = (await sql`
        select id, name, location, decision, saved_at
        from saved_businesses where owner_id = ${ownerId} order by saved_at desc
      `) as Row[]
      return json(200, { businesses: rows.map(mapMeta) })
    }

    if (method === 'POST') {
      const body = JSON.parse(event.body ?? '{}') as {
        ownerId?: string
        business?: {
          id: string
          name: string
          location: string
          decision: string
          intake: unknown
          report: unknown
        }
      }
      const oid = body.ownerId
      const b = body.business
      if (!oid || !b?.id) return json(400, { error: 'ownerId and business required' })

      await sql`
        insert into saved_businesses (id, owner_id, name, location, decision, intake, report)
        values (${b.id}, ${oid}, ${b.name}, ${b.location}, ${b.decision},
          ${JSON.stringify(b.intake)}::jsonb, ${JSON.stringify(b.report)}::jsonb)
        on conflict (id) do update set
          name = excluded.name, location = excluded.location,
          decision = excluded.decision, intake = excluded.intake, report = excluded.report
      `
      return json(200, { ok: true, id: b.id })
    }

    if (method === 'DELETE') {
      if (!ownerId || !id) return json(400, { error: 'ownerId and id required' })
      await sql`delete from saved_businesses where id = ${id} and owner_id = ${ownerId}`
      return json(200, { ok: true })
    }

    return json(405, { error: 'Method not allowed' })
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Database error'
    console.error('saved function error:', message)
    return json(500, { error: message })
  }
}

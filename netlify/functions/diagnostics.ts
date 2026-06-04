import type { Handler } from '@netlify/functions'
import { corsHeaders } from './_shared/headers'
import { initBlobContext, setJob, getJob } from './_shared/jobs'

/** Production health check — GET /.netlify/functions/diagnostics */
export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' }
  }

  const checks: Record<string, { ok: boolean; detail: string }> = {}

  checks.PERPLEXITY_API_KEY = {
    ok: !!process.env.PERPLEXITY_API_KEY,
    detail: process.env.PERPLEXITY_API_KEY ? 'set' : 'missing',
  }

  const mapsKey = process.env.GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY
  checks.GOOGLE_MAPS_API_KEY = {
    ok: !!mapsKey,
    detail: mapsKey ? 'set' : 'missing',
  }

  checks.SITE_ID = {
    ok: !!(process.env.SITE_ID || process.env.NETLIFY_SITE_ID),
    detail: process.env.SITE_ID || process.env.NETLIFY_SITE_ID || 'missing (needed if Blobs auto-config fails)',
  }

  checks.NETLIFY_BLOB_STORE_TOKEN = {
    ok: !!(
      process.env.NETLIFY_BLOB_STORE_TOKEN ||
      process.env.NETLIFY_AUTH_TOKEN ||
      process.env.NETLIFY_API_TOKEN
    ),
    detail:
      process.env.NETLIFY_BLOB_STORE_TOKEN
        ? 'NETLIFY_BLOB_STORE_TOKEN set'
        : process.env.NETLIFY_AUTH_TOKEN
          ? 'NETLIFY_AUTH_TOKEN set'
          : 'optional unless Blobs fails',
  }

  let blobsOk = false
  try {
    const testId = `diag-${Date.now()}`
    await setJob(testId, { status: 'pending', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, event)
    const read = await getJob(testId, event)
    blobsOk = read?.status === 'pending'
    checks.netlify_blobs = { ok: blobsOk, detail: blobsOk ? 'read/write OK' : 'write succeeded but read failed' }
  } catch (e) {
    checks.netlify_blobs = {
      ok: false,
      detail: e instanceof Error ? e.message : 'Blobs error',
    }
  }

  initBlobContext(event)

  const allOk = Object.values(checks).every((c) => c.ok)

  return {
    statusCode: allOk ? 200 : 503,
    headers: corsHeaders,
    body: JSON.stringify({
      status: allOk ? 'healthy' : 'degraded',
      checks,
      node: process.version,
    }),
  }
}

import type { Handler } from '@netlify/functions'
import { corsHeaders } from './_shared/headers'
import { setJob, getJob } from './_shared/jobs'

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' }
  }

  const siteID = process.env.SITE_ID || process.env.NETLIFY_SITE_ID
  const blobToken =
    process.env.NETLIFY_BLOB_STORE_TOKEN ||
    process.env.NETLIFY_AUTH_TOKEN ||
    process.env.NETLIFY_API_TOKEN

  const checks: Record<string, { ok: boolean; detail: string }> = {
    PERPLEXITY_API_KEY: {
      ok: !!process.env.PERPLEXITY_API_KEY,
      detail: process.env.PERPLEXITY_API_KEY ? 'set' : 'missing',
    },
    GOOGLE_MAPS_API_KEY: {
      ok: !!(process.env.GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY),
      detail: process.env.GOOGLE_MAPS_API_KEY ? 'set' : process.env.GOOGLE_PLACES_API_KEY ? 'GOOGLE_PLACES_API_KEY set' : 'missing',
    },
    SITE_ID: {
      ok: !!siteID,
      detail: siteID ?? 'REQUIRED — Netlify → Site configuration → General → Site ID',
    },
    NETLIFY_BLOB_STORE_TOKEN: {
      ok: !!blobToken,
      detail: blobToken
        ? 'set'
        : 'REQUIRED — create at https://app.netlify.com/user/applications#personal-access-tokens',
    },
  }

  try {
    const testId = `diag-${Date.now()}`
    await setJob(testId, { status: 'pending', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
    const read = await getJob(testId)
    checks.netlify_blobs = {
      ok: read?.status === 'pending',
      detail: read?.status === 'pending' ? 'API read/write OK' : 'read failed after write',
    }
  } catch (e) {
    checks.netlify_blobs = {
      ok: false,
      detail: e instanceof Error ? e.message : 'Blobs error',
    }
  }

  const allOk = Object.values(checks).every((c) => c.ok)

  return {
    statusCode: allOk ? 200 : 503,
    headers: corsHeaders,
    body: JSON.stringify({ status: allOk ? 'healthy' : 'degraded', checks }),
  }
}

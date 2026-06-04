import type { Handler } from '@netlify/functions'
import { corsHeaders } from './_shared/headers'
import { setJob } from './_shared/jobs'

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  try {
    const jobId = crypto.randomUUID()
    const now = new Date().toISOString()
    await setJob(jobId, { status: 'pending', createdAt: now, updatedAt: now }, event)
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ jobId }) }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to init job'
    console.error('research-init error:', message)
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({
        error: message,
        hint: 'Enable Netlify Blobs on your site, or set SITE_ID + NETLIFY_BLOB_STORE_TOKEN in env vars.',
      }),
    }
  }
}

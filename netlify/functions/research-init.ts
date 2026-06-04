import type { Handler } from '@netlify/functions'
import { corsHeaders } from './_shared/headers'
import { setJob } from './_shared/jobs'

/** Creates a pending job and returns jobId for the client to pass to research-start (background). */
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
    await setJob(jobId, { status: 'pending', createdAt: now, updatedAt: now })
    return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ jobId }) }
  } catch (e) {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: e instanceof Error ? e.message : 'Failed to init job' }),
    }
  }
}

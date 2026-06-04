import type { Handler } from '@netlify/functions'
import { corsHeaders } from './_shared/headers'
import { getJob } from './_shared/jobs'

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' }
  }

  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  const jobId = event.queryStringParameters?.jobId
  if (!jobId) {
    return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'jobId required' }) }
  }

  try {
    const job = await getJob(jobId, event)
    if (!job) {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({ status: 'pending', message: 'Job not found yet' }),
      }
    }

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        status: job.status,
        report: job.report,
        error: job.error,
        updatedAt: job.updatedAt,
      }),
    }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Status check failed'
    console.error('research-status error:', message)
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: message }),
    }
  }
}

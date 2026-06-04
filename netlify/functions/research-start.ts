import type { Handler } from '@netlify/functions'
import { setJob } from './_shared/jobs'
import { runDeepResearch } from './_shared/perplexity'

/**
 * Netlify Background Function — Perplexity deep-research (1–15 min).
 * Client polls research-status with jobId.
 */
export const handler: Handler = async (event) => {
  const now = new Date().toISOString()

  let jobId = ''
  let intake: Record<string, unknown> = {}
  let places: unknown[] = []
  let center = { lat: 0, lng: 0 }
  let marketSummary: Record<string, unknown> = {}

  try {
    const body = JSON.parse(event.body ?? '{}') as {
      jobId?: string
      intake?: Record<string, unknown>
      places?: unknown[]
      center?: { lat: number; lng: number }
      marketSummary?: Record<string, unknown>
    }

    jobId = String(body.jobId ?? '')
    if (!jobId) throw new Error('jobId is required')

    intake = body.intake ?? {}
    places = body.places ?? []
    center = body.center ?? { lat: 0, lng: 0 }
    marketSummary = body.marketSummary ?? {}

    await setJob(jobId, { status: 'pending', createdAt: now, updatedAt: now }, event)

    const apiKey = process.env.PERPLEXITY_API_KEY
    if (!apiKey) {
      await setJob(
        jobId,
        {
          status: 'error',
          createdAt: now,
          updatedAt: new Date().toISOString(),
          error: 'PERPLEXITY_API_KEY not configured',
        },
        event,
      )
      return { statusCode: 200, body: JSON.stringify({ jobId, status: 'error' }) }
    }

    const report = await runDeepResearch(apiKey, intake, places, center, marketSummary)

    await setJob(
      jobId,
      {
        status: 'complete',
        createdAt: now,
        updatedAt: new Date().toISOString(),
        report,
      },
      event,
    )

    return { statusCode: 200, body: JSON.stringify({ jobId, status: 'complete' }) }
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Research failed'
    console.error('research-start error:', message)
    if (jobId) {
      await setJob(
        jobId,
        {
          status: 'error',
          createdAt: now,
          updatedAt: new Date().toISOString(),
          error: message,
        },
        event,
      ).catch(() => {})
    }
    return { statusCode: 200, body: JSON.stringify({ jobId, status: 'error', error: message }) }
  }
}

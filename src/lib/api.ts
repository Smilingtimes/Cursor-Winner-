import type { Intake } from '@/types/intake'
import type { BusinessReport, PlaceCompetitor } from '@/types/report'
import { generateMockReport, mockPlaces } from '@/lib/mockReport'

const FN = '/.netlify/functions'
const useMock = import.meta.env.VITE_USE_MOCK === 'true'

export interface MapsDataResponse {
  places: PlaceCompetitor[]
  center: { lat: number; lng: number }
  marketSummary?: {
    competitorsNearby: number
    avgRating: number
    totalReviews: number
    priceLevelSpread: number[]
  }
}

export type AnalysisResult = {
  report: BusinessReport
  usedFallback: boolean
  fallbackReason?: string
}

export async function fetchMapsData(intake: Intake): Promise<MapsDataResponse> {
  if (useMock) {
    const places = mockPlaces(intake)
    return { places, center: { lat: 30.2672, lng: -97.7431 } }
  }

  const res = await fetch(`${FN}/maps-data`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      city: intake.city,
      state: intake.state,
      radius: intake.radius,
      businessType: intake.businessType,
      keyword: intake.businessDescription || intake.businessType,
    }),
  })

  if (!res.ok) {
    const places = mockPlaces(intake)
    return { places, center: { lat: 30.2672, lng: -97.7431 } }
  }

  return res.json()
}

async function parseApiError(res: Response, fallback: string): Promise<string> {
  try {
    const data = (await res.json()) as { error?: string; hint?: string }
    const parts = [data.error ?? fallback, data.hint].filter(Boolean)
    return `${parts.join(' — ')} (HTTP ${res.status})`
  } catch {
    return `${fallback} (HTTP ${res.status})`
  }
}

async function initResearchJob(): Promise<string> {
  const res = await fetch(`${FN}/research-init`, { method: 'POST' })
  if (!res.ok) throw new Error(await parseApiError(res, 'Failed to start research job'))
  const data = (await res.json()) as { jobId: string }
  if (!data.jobId) throw new Error('research-init returned no jobId')
  return data.jobId
}

async function triggerBackgroundResearch(
  jobId: string,
  intake: Intake,
  places: PlaceCompetitor[],
  center: { lat: number; lng: number },
  marketSummary?: MapsDataResponse['marketSummary'],
): Promise<void> {
  const res = await fetch(`${FN}/research-start-background`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jobId, intake, places, center, marketSummary }),
  })
  // Background functions return 202 immediately; body is empty
  if (!res.ok && res.status !== 202) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error ?? `Research start failed (${res.status})`)
  }
}

async function pollResearchStatus(
  jobId: string,
  onProgress?: (message: string) => void,
  maxAttempts = 60,
  intervalMs = 5000,
): Promise<BusinessReport> {
  for (let i = 0; i < maxAttempts; i++) {
    onProgress?.(`Deep research in progress… (${Math.min(i + 1, maxAttempts)}/${maxAttempts})`)

    const res = await fetch(`${FN}/research-status?jobId=${encodeURIComponent(jobId)}`)
    const data = (await res.json()) as {
      status: string
      report?: BusinessReport
      error?: string
    }

    if (data.status === 'complete' && data.report) {
      return data.report
    }
    if (data.status === 'error') {
      throw new Error(data.error ?? 'Research failed')
    }

    await new Promise((r) => setTimeout(r, intervalMs))
  }
  throw new Error('Research timed out — try again or use sample report')
}

export async function runFullAnalysis(
  intake: Intake,
  onProgress?: (message: string) => void,
): Promise<AnalysisResult> {
  if (useMock) {
    const places = mockPlaces(intake)
    return { report: generateMockReport(intake, places), usedFallback: true, fallbackReason: 'Mock mode enabled' }
  }

  onProgress?.('Fetching competitor data from Google Maps…')
  const { places, center, marketSummary } = await fetchMapsData(intake)

  try {
    onProgress?.('Starting Perplexity deep research…')
    const jobId = await initResearchJob()
    await triggerBackgroundResearch(jobId, intake, places, center, marketSummary)
    const report = await pollResearchStatus(jobId, onProgress)
    return { report, usedFallback: false }
  } catch (e) {
    const reason = e instanceof Error ? e.message : 'API unavailable'
    onProgress?.('Using demo data — live research unavailable')
    return {
      report: generateMockReport(intake, places),
      usedFallback: true,
      fallbackReason: reason,
    }
  }
}

/** @deprecated Use fetchMapsData */
export const searchPlaces = fetchMapsData

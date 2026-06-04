import { connectLambda, getStore } from '@netlify/blobs'
import type { HandlerEvent } from '@netlify/functions'

export type JobStatus = 'pending' | 'complete' | 'error'

export interface ResearchJob {
  status: JobStatus
  createdAt: string
  updatedAt: string
  report?: unknown
  error?: string
}

const STORE = 'localedge-research-jobs'

/** Required for Netlify Functions v1 (Lambda compatibility) — without this, Blobs throw in production. */
export function initBlobContext(event: HandlerEvent) {
  try {
    connectLambda(event)
  } catch {
    /* already connected or unsupported runtime */
  }
}

function getBlobStore(event: HandlerEvent) {
  initBlobContext(event)

  const siteID = process.env.SITE_ID || process.env.NETLIFY_SITE_ID
  const token =
    process.env.NETLIFY_BLOB_STORE_TOKEN ||
    process.env.NETLIFY_AUTH_TOKEN ||
    process.env.NETLIFY_API_TOKEN

  if (siteID && token) {
    return getStore({ name: STORE, siteID, token, consistency: 'strong' })
  }

  return getStore({ name: STORE, consistency: 'strong' })
}

export async function setJob(jobId: string, job: ResearchJob, event: HandlerEvent) {
  await getBlobStore(event).setJSON(jobId, job)
}

export async function getJob(jobId: string, event: HandlerEvent): Promise<ResearchJob | null> {
  return getBlobStore(event).get(jobId, { type: 'json' }) as Promise<ResearchJob | null>
}

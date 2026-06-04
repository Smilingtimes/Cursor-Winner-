import { getStore } from '@netlify/blobs'

export type JobStatus = 'pending' | 'complete' | 'error'

export interface ResearchJob {
  status: JobStatus
  createdAt: string
  updatedAt: string
  report?: unknown
  error?: string
}

const STORE = 'localedge-research-jobs'

function store() {
  return getStore({ name: STORE, consistency: 'strong' })
}

export async function setJob(jobId: string, job: ResearchJob) {
  await store().setJSON(jobId, job)
}

export async function getJob(jobId: string): Promise<ResearchJob | null> {
  return store().get(jobId, { type: 'json' }) as Promise<ResearchJob | null>
}

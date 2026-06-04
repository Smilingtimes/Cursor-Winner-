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
const NETLIFY_API = 'https://api.netlify.com'

function requireBlobCredentials() {
  const siteID = process.env.SITE_ID || process.env.NETLIFY_SITE_ID
  const token =
    process.env.NETLIFY_BLOB_STORE_TOKEN ||
    process.env.NETLIFY_AUTH_TOKEN ||
    process.env.NETLIFY_API_TOKEN

  if (!siteID || !token) {
    throw new Error(
      'Netlify Blobs credentials missing. In Netlify → Site configuration → Environment variables, add SITE_ID (your site ID) and NETLIFY_BLOB_STORE_TOKEN (personal access token with Blobs scope). Then redeploy.',
    )
  }

  return { siteID, token }
}

/**
 * Use Netlify API (not edge URL) so reads/writes work without uncachedEdgeURL.
 * Do NOT use connectLambda + strong consistency — that triggers the uncachedEdgeURL error.
 */
function getBlobStore() {
  const { siteID, token } = requireBlobCredentials()

  return getStore({
    name: STORE,
    siteID,
    token,
    apiURL: NETLIFY_API,
    consistency: 'strong',
  })
}

export async function setJob(jobId: string, job: ResearchJob) {
  await getBlobStore().setJSON(jobId, job)
}

export async function getJob(jobId: string): Promise<ResearchJob | null> {
  return getBlobStore().get(jobId, { type: 'json' }) as Promise<ResearchJob | null>
}

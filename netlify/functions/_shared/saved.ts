import { getStore } from '@netlify/blobs'

export interface SavedRecord {
  id: string
  name: string
  location: string
  decision: string
  savedAt: string
  intake: unknown
  report: unknown
}

const STORE = 'localedge-saved-reports'
const NETLIFY_API = 'https://api.netlify.com'

function requireBlobCredentials() {
  const siteID = process.env.SITE_ID || process.env.NETLIFY_SITE_ID
  const token =
    process.env.NETLIFY_BLOB_STORE_TOKEN ||
    process.env.NETLIFY_AUTH_TOKEN ||
    process.env.NETLIFY_API_TOKEN

  if (!siteID || !token) {
    throw new Error(
      'Netlify Blobs credentials missing. Add SITE_ID and NETLIFY_BLOB_STORE_TOKEN in Netlify env vars, then redeploy.',
    )
  }
  return { siteID, token }
}

function store() {
  const { siteID, token } = requireBlobCredentials()
  return getStore({ name: STORE, siteID, token, apiURL: NETLIFY_API, consistency: 'strong' })
}

export async function setSavedReport(id: string, record: SavedRecord) {
  await store().setJSON(id, record)
}

export async function getSavedReport(id: string): Promise<SavedRecord | null> {
  return store().get(id, { type: 'json' }) as Promise<SavedRecord | null>
}

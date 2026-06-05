import type { Intake } from '@/types/intake'
import type { BusinessReport } from '@/types/report'
import { defaultIntake } from '@/types/intake'

const INTAKE_KEY = 'localedge_intake'
const REPORT_KEY = 'localedge_report'
const SAVED_KEY = 'localedge_saved'
const OWNER_KEY = 'localedge_owner'
const SAVED_FN = '/.netlify/functions/saved'

export interface SavedBusiness {
  id: string
  name: string
  location: string
  decision: string
  savedAt: string
  intake?: Intake
  report?: BusinessReport
}

/** Stable per-browser id so each user sees their own saved businesses in Neon. */
export function getOwnerId(): string {
  try {
    let id = localStorage.getItem(OWNER_KEY)
    if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(OWNER_KEY, id)
    }
    return id
  } catch {
    return 'anon'
  }
}

// Write to both storages so the active report survives a browser/tab restart
// (sessionStorage alone is cleared on close). Reads prefer sessionStorage, then
// fall back to localStorage. All access is guarded for private-mode / quota errors.
function setBoth(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
  try {
    localStorage.setItem(key, value)
  } catch {
    /* ignore */
  }
}

function getEither(key: string): string | null {
  try {
    const s = sessionStorage.getItem(key)
    if (s) return s
  } catch {
    /* ignore */
  }
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function removeBoth(key: string) {
  try {
    sessionStorage.removeItem(key)
  } catch {
    /* ignore */
  }
  try {
    localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}

export function saveIntake(intake: Intake) {
  setBoth(INTAKE_KEY, JSON.stringify(intake))
}

export function loadIntake(): Intake {
  try {
    const raw = getEither(INTAKE_KEY)
    if (raw) return { ...defaultIntake, ...JSON.parse(raw) }
  } catch {
    /* ignore */
  }
  return { ...defaultIntake }
}

export function saveReport(report: BusinessReport) {
  setBoth(REPORT_KEY, JSON.stringify(report))
}

export function loadReport(): BusinessReport | null {
  try {
    const raw = getEither(REPORT_KEY)
    if (raw) return JSON.parse(raw) as BusinessReport
  } catch {
    /* ignore */
  }
  return null
}

export function clearReport() {
  removeBoth(REPORT_KEY)
}

function readLocalMirror(): SavedBusiness[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY)
    if (raw) return JSON.parse(raw) as SavedBusiness[]
  } catch {
    /* ignore */
  }
  return []
}

function writeLocalMirror(list: SavedBusiness[]) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list))
  } catch {
    /* ignore quota / private mode */
  }
}

/** List saved businesses from Neon; fall back to the local mirror on any error. */
export async function listSavedBusinesses(): Promise<SavedBusiness[]> {
  try {
    const res = await fetch(`${SAVED_FN}?ownerId=${encodeURIComponent(getOwnerId())}`)
    if (!res.ok) throw new Error(`status ${res.status}`)
    const data = (await res.json()) as { businesses: SavedBusiness[] }
    return data.businesses ?? []
  } catch {
    return readLocalMirror()
  }
}

/** Persist the current report + intake to Neon (and mirror locally). Returns the id. */
export async function saveBusiness(intake: Intake, report: BusinessReport): Promise<string> {
  const id = crypto.randomUUID()
  const entry: SavedBusiness = {
    id,
    name: report.businessName || intake.businessName || intake.businessType || 'Untitled business',
    location: [intake.city, intake.state].filter(Boolean).join(', '),
    decision: report.verdict.decision,
    savedAt: new Date().toISOString(),
    intake,
    report,
  }

  // Always mirror locally first so the save survives even if the DB call fails.
  writeLocalMirror([entry, ...readLocalMirror().filter((b) => b.id !== id)])

  try {
    await fetch(SAVED_FN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ownerId: getOwnerId(), business: entry }),
    })
  } catch {
    /* kept in local mirror */
  }
  return id
}

export async function deleteSavedBusiness(id: string): Promise<void> {
  writeLocalMirror(readLocalMirror().filter((b) => b.id !== id))
  try {
    await fetch(`${SAVED_FN}?ownerId=${encodeURIComponent(getOwnerId())}&id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
  } catch {
    /* mirror already updated */
  }
}

/** Load a saved business into the active session so all pages render it. */
export async function openSavedBusiness(id: string): Promise<boolean> {
  try {
    const res = await fetch(
      `${SAVED_FN}?ownerId=${encodeURIComponent(getOwnerId())}&id=${encodeURIComponent(id)}`,
    )
    if (res.ok) {
      const data = (await res.json()) as { business: SavedBusiness | null }
      if (data.business?.intake && data.business?.report) {
        saveIntake(data.business.intake)
        saveReport(data.business.report)
        return true
      }
    }
  } catch {
    /* fall back to local mirror */
  }

  const found = readLocalMirror().find((b) => b.id === id)
  if (found?.intake && found?.report) {
    saveIntake(found.intake)
    saveReport(found.report)
    return true
  }
  return false
}

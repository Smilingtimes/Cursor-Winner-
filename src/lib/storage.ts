import type { Intake } from '@/types/intake'
import type { BusinessReport } from '@/types/report'
import { defaultIntake } from '@/types/intake'

const INTAKE_KEY = 'localedge_intake'
const REPORT_KEY = 'localedge_report'
const SAVED_KEY = 'localedge_saved'

export interface SavedBusiness {
  id: string
  name: string
  location: string
  decision: string
  savedAt: string
  intake: Intake
  report: BusinessReport
}

export function saveIntake(intake: Intake) {
  sessionStorage.setItem(INTAKE_KEY, JSON.stringify(intake))
}

export function loadIntake(): Intake {
  try {
    const raw = sessionStorage.getItem(INTAKE_KEY)
    if (raw) return { ...defaultIntake, ...JSON.parse(raw) }
  } catch {
    /* ignore */
  }
  return { ...defaultIntake }
}

export function saveReport(report: BusinessReport) {
  sessionStorage.setItem(REPORT_KEY, JSON.stringify(report))
}

export function loadReport(): BusinessReport | null {
  try {
    const raw = sessionStorage.getItem(REPORT_KEY)
    if (raw) return JSON.parse(raw) as BusinessReport
  } catch {
    /* ignore */
  }
  return null
}

export function clearReport() {
  sessionStorage.removeItem(REPORT_KEY)
}

export function listSavedBusinesses(): SavedBusiness[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY)
    if (raw) return JSON.parse(raw) as SavedBusiness[]
  } catch {
    /* ignore */
  }
  return []
}

/** Persist the current report + intake as a saved business. Returns the new id. */
export function saveBusiness(intake: Intake, report: BusinessReport): string {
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
  const next = [entry, ...listSavedBusinesses()]
  localStorage.setItem(SAVED_KEY, JSON.stringify(next))
  return id
}

export function deleteSavedBusiness(id: string) {
  const next = listSavedBusinesses().filter((b) => b.id !== id)
  localStorage.setItem(SAVED_KEY, JSON.stringify(next))
}

/** Load a saved business into the active session so all pages render it. */
export function openSavedBusiness(id: string): boolean {
  const found = listSavedBusinesses().find((b) => b.id === id)
  if (!found) return false
  saveIntake(found.intake)
  saveReport(found.report)
  return true
}

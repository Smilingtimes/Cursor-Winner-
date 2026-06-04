import type { Intake } from '@/types/intake'
import type { BusinessReport } from '@/types/report'
import { defaultIntake } from '@/types/intake'

const INTAKE_KEY = 'localedge_intake'
const REPORT_KEY = 'localedge_report'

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

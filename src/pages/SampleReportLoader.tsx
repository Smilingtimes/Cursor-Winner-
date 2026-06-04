import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadSampleAnalysis } from '@/lib/sampleReport'
import { Icon } from '@/components/ui/Icon'

/** Loads full sample report then redirects to Market Validation */
export function SampleReportLoader() {
  const navigate = useNavigate()

  useEffect(() => {
    loadSampleAnalysis()
    navigate('/validation', { replace: true })
  }, [navigate])

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <Icon name="progress_activity" className="animate-spin text-4xl text-primary" />
      <p className="text-on-surface-variant">Loading sample analysis for Harvest & Hearth Café…</p>
    </div>
  )
}

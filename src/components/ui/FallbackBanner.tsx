import { useEffect, useState } from 'react'
import { Icon } from '@/components/ui/Icon'

export function FallbackBanner() {
  const [reason, setReason] = useState<string | null>(null)

  useEffect(() => {
    setReason(sessionStorage.getItem('localedge_fallback'))
  }, [])

  if (!reason) return null

  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-warning/30 bg-[#ff9500]/10 p-4">
      <Icon name="info" className="text-warning shrink-0" />
      <div>
        <p className="text-sm font-semibold text-on-surface">Demo data mode</p>
        <p className="text-sm text-on-surface-variant">{reason}</p>
      </div>
    </div>
  )
}

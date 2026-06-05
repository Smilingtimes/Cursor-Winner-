import { useEffect, useState } from 'react'
import { Icon } from '@/components/ui/Icon'

export function FallbackBanner() {
  const [reason, setReason] = useState<string | null>(null)

  useEffect(() => {
    setReason(sessionStorage.getItem('localedge_fallback'))
  }, [])

  if (!reason) return null

  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-4">
      <Icon name="lightbulb" className="shrink-0 text-[#B45309]" filled />
      <div>
        <p className="text-sm font-semibold text-[#92400E]">You're viewing demo data</p>
        <p className="text-sm text-[#92400E]/80">
          Run a real analysis to unlock live, hyperlocal insights for your business.
        </p>
        <p className="mt-1 text-xs text-[#92400E]/60">Reason: {reason}</p>
      </div>
    </div>
  )
}

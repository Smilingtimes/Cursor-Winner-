import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { useReport } from '@/hooks/useReport'
import { loadIntake, saveBusiness } from '@/lib/storage'

export function SaveBusinessButton() {
  const { report } = useReport()
  const [saved, setSaved] = useState(false)

  if (!report) return null

  const handleSave = () => {
    saveBusiness(loadIntake(), report)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2200)
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-all ${
        saved
          ? 'bg-[#10B981] text-white'
          : 'bg-surface-container text-on-surface ring-1 ring-outline-variant/30 hover:bg-surface-container-high'
      }`}
    >
      <Icon name={saved ? 'check_circle' : 'bookmark_add'} size={18} filled={saved} />
      {saved ? 'Saved' : 'Save Business'}
    </button>
  )
}

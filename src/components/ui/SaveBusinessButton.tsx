import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'
import { useReport } from '@/hooks/useReport'
import { loadIntake, saveBusiness } from '@/lib/storage'

export function SaveBusinessButton() {
  const { report } = useReport()
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')

  if (!report) return null

  const handleSave = async () => {
    if (status === 'saving') return
    setStatus('saving')
    try {
      await saveBusiness(loadIntake(), report)
      setStatus('saved')
      window.setTimeout(() => setStatus('idle'), 2200)
    } catch {
      setStatus('idle')
    }
  }

  const saved = status === 'saved'
  const saving = status === 'saving'

  return (
    <button
      type="button"
      onClick={handleSave}
      disabled={saving}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-all disabled:opacity-70 ${
        saved
          ? 'bg-[#10B981] text-white'
          : 'bg-surface-container text-on-surface ring-1 ring-outline-variant/30 hover:bg-surface-container-high'
      }`}
    >
      <Icon
        name={saved ? 'check_circle' : saving ? 'progress_activity' : 'bookmark_add'}
        size={18}
        filled={saved}
        className={saving ? 'animate-spin' : ''}
      />
      {saved ? 'Saved' : saving ? 'Saving…' : 'Save Business'}
    </button>
  )
}

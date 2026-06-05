import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { SectionHeader, GlassCard, PrimaryButton } from '@/components/ui/Primitives'
import {
  deleteSavedBusiness,
  listSavedBusinesses,
  openSavedBusiness,
  type SavedBusiness,
} from '@/lib/storage'

const decisionStyles: Record<string, string> = {
  GO: 'bg-[#10B981]/12 text-[#047857] ring-[#10B981]/30',
  PIVOT: 'bg-[#F59E0B]/15 text-[#b45309] ring-[#F59E0B]/30',
  AVOID: 'bg-error/10 text-error ring-error/30',
}

export function SavedBusinesses() {
  const [items, setItems] = useState<SavedBusiness[]>(() => listSavedBusinesses())
  const navigate = useNavigate()

  useEffect(() => {
    const refresh = () => setItems(listSavedBusinesses())
    refresh()
    window.addEventListener('focus', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('focus', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const handleOpen = (id: string) => {
    if (openSavedBusiness(id)) navigate('/command-center')
  }

  const handleDelete = (id: string) => {
    deleteSavedBusiness(id)
    setItems(listSavedBusinesses())
  }

  return (
    <div className="pb-16">
      <SectionHeader
        title="Saved Businesses"
        subtitle="Your saved launch analyses. Open one to reload its full report."
      />

      {items.length === 0 ? (
        <GlassCard className="py-16 text-center">
          <Icon name="bookmarks" className="mx-auto mb-4 text-4xl text-outline" />
          <p className="text-on-surface-variant">
            No saved businesses yet. Run an analysis and tap{' '}
            <span className="font-semibold text-on-surface">Save Business</span> to keep it here.
          </p>
          <div className="mt-6">
            <PrimaryButton to="/intake" icon="arrow_forward">
              Start Analysis
            </PrimaryButton>
          </div>
        </GlassCard>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((b) => (
            <GlassCard key={b.id} className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-on-surface">{b.name}</h3>
                  {b.location && (
                    <p className="text-sm text-on-surface-variant">{b.location}</p>
                  )}
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                    decisionStyles[b.decision] ?? 'bg-surface-container text-on-surface-variant ring-outline-variant/30'
                  }`}
                >
                  {b.decision}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant">
                Saved {new Date(b.savedAt).toLocaleDateString()}
              </p>
              <div className="mt-auto flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleOpen(b.id)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-opacity hover:opacity-90"
                >
                  <Icon name="open_in_new" size={16} />
                  Open
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(b.id)}
                  aria-label={`Delete ${b.name}`}
                  className="inline-flex items-center justify-center rounded-full p-2.5 text-on-surface-variant ring-1 ring-outline-variant/30 transition-colors hover:bg-error/10 hover:text-error"
                >
                  <Icon name="delete" size={18} />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  )
}

import { Link, useLocation } from 'react-router-dom'
import { JOURNEY } from '@/lib/journey'
import { Icon } from '@/components/ui/Icon'

export function JourneyNav() {
  const { pathname } = useLocation()
  const idx = JOURNEY.findIndex((j) => j.path === pathname)
  const next = idx >= 0 && idx < JOURNEY.length - 1 ? JOURNEY[idx + 1] : null
  const prev = idx > 0 ? JOURNEY[idx - 1] : idx === 0 ? { path: '/intake', label: 'Intake' } : null

  if (idx < 0 && pathname !== '/intake') return null

  return (
    <div className="mt-12 flex items-center justify-between border-t border-outline-variant/20 pt-8">
      {prev ? (
        <Link to={prev.path} className="flex items-center gap-1 text-sm font-medium text-on-surface-variant hover:text-primary">
          <Icon name="arrow_back" className="text-sm" />
          {prev.label}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          to={next.path}
          className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-sm hover:opacity-90"
        >
          Continue to {next.label}
          <Icon name="arrow_forward" className="text-sm transition-transform group-hover:translate-x-1" />
        </Link>
      )}
      {!next && pathname !== '/command-center' && (
        <Link
          to="/command-center"
          className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary shadow-sm"
        >
          View AI Verdict
          <Icon name="auto_awesome" className="text-sm" filled />
        </Link>
      )}
    </div>
  )
}

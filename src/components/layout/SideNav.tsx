import { Link, useLocation } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'

const NAV = [
  { path: '/validation', label: 'Market Analysis', icon: 'analytics' },
  { path: '/customer-gap', label: 'Customer Gap', icon: 'groups' },
  { path: '/competitive', label: 'Competitive', icon: 'leaderboard' },
  { path: '/pricing', label: 'Pricing', icon: 'payments' },
  { path: '/setup', label: 'Setup', icon: 'checklist' },
  { path: '/financial', label: 'Financials', icon: 'account_balance' },
  { path: '/brand', label: 'Brand', icon: 'palette' },
  { path: '/roadmap', label: 'Roadmap', icon: 'route' },
  { path: '/command-center', label: 'AI Verdict', icon: 'auto_awesome', filled: true },
]

export function SideNav() {
  const { pathname } = useLocation()

  return (
    <nav className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-outline-variant/20 bg-surface p-3 md:flex">
      <div className="mb-6 px-2 pt-2">
        <Link to="/" className="flex items-center gap-2">
          <Icon name="insights" className="text-primary text-2xl" filled />
          <span className="text-lg font-bold tracking-tight text-primary">LocalEdge AI</span>
        </Link>
        <p className="mt-1 text-xs font-semibold text-on-surface-variant">Launch Intelligence</p>
      </div>

      <Link
        to="/intake"
        className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-medium text-on-primary shadow-sm transition-opacity hover:opacity-90"
      >
        <Icon name="add" size={18} />
        New Analysis
      </Link>

      <ul className="flex flex-1 flex-col gap-1 overflow-y-auto">
        <li>
          <Link
            to="/intake"
            className={`flex items-center gap-3 rounded-lg p-2.5 text-sm transition-all ${
              pathname === '/intake'
                ? 'bg-primary-container font-bold text-on-primary-container shadow-sm'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <Icon name="edit_note" size={20} />
            Intake Wizard
          </Link>
        </li>
        {NAV.map((item) => {
          const active = pathname === item.path
          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 rounded-lg p-2.5 text-sm transition-all ${
                  active
                    ? 'bg-primary-container font-bold text-on-primary-container shadow-[0_2px_8px_rgba(0,112,235,0.15)]'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <Icon name={item.icon} size={20} filled={item.filled && active} />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>

      <ul className="mt-auto flex flex-col gap-1 border-t border-outline-variant/20 pt-3">
        <li>
          <span className="flex cursor-default items-center gap-3 rounded-lg p-2.5 text-sm text-on-surface-variant">
            <Icon name="settings" size={20} />
            Settings
          </span>
        </li>
      </ul>
    </nav>
  )
}

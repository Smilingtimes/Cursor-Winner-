import { Link, useLocation } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'

const STEPS = [
  { path: '/intake', label: 'Intake Wizard', icon: 'edit_note' },
  { path: '/validation', label: 'Market Analysis', icon: 'analytics' },
  { path: '/customer-gap', label: 'Customer Gap', icon: 'groups' },
  { path: '/competitive', label: 'Competitive', icon: 'leaderboard' },
  { path: '/pricing', label: 'Pricing', icon: 'payments' },
  { path: '/setup', label: 'Setup', icon: 'checklist' },
  { path: '/financial', label: 'Financials', icon: 'account_balance' },
  { path: '/brand', label: 'Brand', icon: 'palette' },
  { path: '/roadmap', label: 'Roadmap', icon: 'route' },
  { path: '/command-center', label: 'AI Verdict', icon: 'auto_awesome' },
]

export function SideNav() {
  const { pathname } = useLocation()
  const currentIndex = STEPS.findIndex((s) => s.path === pathname)
  const completed = currentIndex < 0 ? 0 : currentIndex
  const progress = Math.round((completed / (STEPS.length - 1)) * 100)

  return (
    <nav className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col bg-[#0F0F1A] p-3 text-white md:flex">
      <div className="mb-5 px-2 pt-2">
        <Link to="/" className="flex items-center gap-2">
          <Icon name="insights" className="text-2xl text-[#3B82F6]" filled />
          <span className="text-lg font-bold tracking-tight text-white">LocalEdge AI</span>
        </Link>
        <p className="mt-1 text-xs font-semibold text-white/40">Launch Intelligence</p>
      </div>

      <Link
        to="/intake"
        className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#3B82F6] py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
      >
        <Icon name="add" size={18} />
        New Analysis
      </Link>

      <div className="mb-4 px-2">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-white/50">
          <span>Progress</span>
          <span>
            {completed + (currentIndex >= 0 ? 1 : 0)} of {STEPS.length}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#10B981] transition-all duration-500"
            style={{ width: `${currentIndex >= 0 ? progress : 0}%` }}
          />
        </div>
      </div>

      <ul className="flex flex-1 flex-col gap-1 overflow-y-auto pr-1">
        {STEPS.map((item, i) => {
          const active = pathname === item.path
          const isDone = currentIndex >= 0 && i < currentIndex
          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`group flex items-center gap-3 rounded-lg p-2.5 text-sm transition-all ${
                  active
                    ? 'bg-white/10 font-semibold text-white shadow-[inset_3px_0_0_0_#3B82F6]'
                    : 'text-white/55 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    isDone
                      ? 'bg-[#10B981] text-white'
                      : active
                        ? 'bg-[#3B82F6] text-white'
                        : 'bg-white/10 text-white/50'
                  }`}
                >
                  {isDone ? <Icon name="check" size={14} filled /> : i + 1}
                </span>
                <Icon name={item.icon} size={18} filled={active} />
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <ul className="mt-auto flex flex-col gap-1 border-t border-white/10 pt-3">
        <li>
          <Link
            to="/saved"
            className={`flex items-center gap-3 rounded-lg p-2.5 text-sm transition-all ${
              pathname === '/saved'
                ? 'bg-white/10 font-semibold text-white'
                : 'text-white/55 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Icon name="bookmarks" size={20} filled={pathname === '/saved'} />
            Saved Businesses
          </Link>
        </li>
      </ul>
    </nav>
  )
}

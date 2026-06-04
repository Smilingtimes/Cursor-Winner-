import { Link, useLocation } from 'react-router-dom'
import { SideNav } from '@/components/layout/SideNav'
import { Icon } from '@/components/ui/Icon'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const isLanding = pathname === '/'

  if (isLanding) {
    return <div className="min-h-screen bg-background text-on-surface">{children}</div>
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <SideNav />
      <div className="md:ml-64">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-outline-variant/30 bg-surface/80 px-4 backdrop-blur-md md:hidden">
          <Link to="/" className="flex items-center gap-2 font-bold text-primary">
            <Icon name="insights" filled />
            LocalEdge AI
          </Link>
          <Link to="/intake" className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-on-primary">
            Analyze
          </Link>
        </header>
        <main className="min-h-screen p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}

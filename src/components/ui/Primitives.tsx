import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/Icon'

export function GlassCard({
  children,
  className = '',
  ai = false,
  style,
}: {
  children: ReactNode
  className?: string
  ai?: boolean
  style?: React.CSSProperties
}) {
  return (
    <div className={`rounded-xl p-6 ${ai ? 'ai-gradient' : 'glass-panel'} ${className}`} style={style}>
      {children}
    </div>
  )
}

export function AiBadge({ label = 'AI Generated' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#6E56CF]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#6E56CF] ring-1 ring-[#6E56CF]/20">
      <Icon name="auto_awesome" size={13} filled />
      {label}
    </span>
  )
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <header className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-on-surface md:text-[32px]">{title}</h1>
        {subtitle && <p className="mt-1 text-base text-on-surface-variant">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}

export function PrimaryButton({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
  disabled,
  icon,
}: {
  children: ReactNode
  to?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
  disabled?: boolean
  icon?: string
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 disabled:opacity-50'
  const styles =
    variant === 'primary'
      ? 'bg-primary text-on-primary shadow-floating hover:opacity-90'
      : 'border border-outline-variant/20 bg-surface-container text-on-surface hover:bg-surface-container-high'

  const cls = `${base} ${styles} ${className}`

  const inner = (
    <>
      {children}
      {icon && <Icon name={icon} className="text-sm" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={cls} disabled={disabled}>
      {inner}
    </button>
  )
}

export function MetricTile({
  label,
  value,
  suffix = '',
  accent,
  icon,
  large,
}: {
  label: string
  value: number | string
  suffix?: string
  accent?: string
  icon?: string
  large?: boolean
}) {
  return (
    <div className="glass-panel flex flex-col gap-2 rounded-xl p-6">
      <div className="flex items-center gap-2">
        {icon && <Icon name={icon} className="text-outline" size={20} />}
        <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">{label}</span>
      </div>
      <span
        className={`font-bold tabular-nums text-on-surface ${large ? 'text-5xl' : 'text-3xl'}`}
        style={accent ? { color: accent } : undefined}
      >
        {value}
        {suffix}
      </span>
    </div>
  )
}

export function ScoreRing({ score, size = 120 }: { score: number; size?: number }) {
  const r = (size - 12) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 70 ? '#008733' : score >= 50 ? '#ff9500' : '#ba1a1a'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#ebe7e7" strokeWidth="8" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-2xl font-bold text-on-surface">{score}</span>
    </div>
  )
}

export function InsightPanel({
  title,
  items,
  variant = 'default',
}: {
  title: string
  items: string[]
  variant?: 'default' | 'risk' | 'success'
}) {
  const border =
    variant === 'risk' ? 'border-l-error' : variant === 'success' ? 'border-l-[#008733]' : 'border-l-primary'

  return (
    <GlassCard ai={variant === 'default'} className={`border-l-4 ${border}`}>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="text-sm leading-relaxed text-on-surface">
            {item}
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}

export function VerdictBadge({
  decision,
  confidence,
}: {
  decision: 'GO' | 'PIVOT' | 'AVOID'
  confidence: number
}) {
  const colors = {
    GO: 'bg-[#008733]/10 text-[#006b27] border-[#008733]/30',
    PIVOT: 'bg-[#ff9500]/15 text-[#b45309] border-[#ff9500]/30',
    AVOID: 'bg-error/10 text-error border-error/30',
  }

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex flex-col items-center rounded-3xl border px-10 py-8 ${colors[decision]}`}
    >
      <span className="text-5xl font-black tracking-tight">{decision}</span>
      <span className="mt-2 text-xl font-semibold">{confidence}% Confidence</span>
    </motion.div>
  )
}

export function ScoreBar({
  label,
  value,
  invert = false,
}: {
  label: string
  value: number
  invert?: boolean
}) {
  const good = invert ? value <= 40 : value >= 70
  const mid = invert ? value <= 60 : value >= 50
  const color = good ? '#10B981' : mid ? '#F59E0B' : '#EF4444'
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium text-on-surface-variant">{label}</span>
        <span className="font-bold tabular-nums text-on-surface">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-container-high">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </div>
  )
}

export function CitationList({ citations }: { citations?: { title: string; url: string }[] }) {
  if (!citations || citations.length === 0) return null
  return (
    <GlassCard>
      <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        <Icon name="link" size={16} />
        Sources &amp; Evidence ({citations.length})
      </h3>
      <ol className="space-y-2">
        {citations.map((c, i) => (
          <li key={c.url} className="flex gap-2 text-sm">
            <span className="font-semibold text-[#6E56CF]">[{i + 1}]</span>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
              title={c.url}
            >
              {c.title}
            </a>
          </li>
        ))}
      </ol>
    </GlassCard>
  )
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-surface-container-high">
      <motion.div
        className="h-full rounded-full bg-primary"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.6 }}
      />
    </div>
  )
}

export function EmptyReport({ message }: { message?: string }) {
  return (
    <GlassCard className="py-16 text-center">
      <Icon name="analytics" className="mx-auto mb-4 text-4xl text-outline" />
      <p className="text-on-surface-variant">{message ?? 'Complete the business intake to generate your AI report.'}</p>
      <div className="mt-6">
        <PrimaryButton to="/intake" icon="arrow_forward">
          Start Analysis
        </PrimaryButton>
      </div>
    </GlassCard>
  )
}

export function CompetitorMap({
  places,
  center,
}: {
  places: { name: string; lat: number; lng: number; rating: number }[]
  center: { lat: number; lng: number }
}) {
  const minLat = Math.min(...places.map((p) => p.lat), center.lat) - 0.01
  const maxLat = Math.max(...places.map((p) => p.lat), center.lat) + 0.01
  const minLng = Math.min(...places.map((p) => p.lng), center.lng) - 0.01
  const maxLng = Math.max(...places.map((p) => p.lng), center.lng) + 0.01

  const toX = (lng: number) => ((lng - minLng) / (maxLng - minLng || 1)) * 100
  const toY = (lat: number) => 100 - ((lat - minLat) / (maxLat - minLat || 1)) * 100

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-surface-variant bg-surface-container-low">
      <div
        className="absolute z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-primary shadow-sm ring-4 ring-primary/20"
        style={{ left: `${toX(center.lng)}%`, top: `${toY(center.lat)}%` }}
        title="Your location"
      />
      {places.map((p, i) => (
        <div
          key={i}
          className="absolute z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-secondary"
          style={{ left: `${toX(p.lng)}%`, top: `${toY(p.lat)}%` }}
          title={`${p.name} (${p.rating})`}
        />
      ))}
      <div className="absolute bottom-4 left-4 flex gap-4 text-xs text-on-surface-variant">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-primary" /> You
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-secondary" /> Competitors
        </span>
      </div>
    </div>
  )
}

export function PageExportButton() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface px-4 py-2 text-sm font-medium text-on-surface shadow-sm transition-colors hover:bg-surface-container"
    >
      <Icon name="download" size={18} />
      Export
    </button>
  )
}

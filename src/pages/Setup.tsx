import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, ScoreRing, EmptyReport } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

function Checklist({ title, items }: { title: string; items: { label: string; done: boolean }[] }) {
  return (
    <GlassCard>
      <h3 className="mb-4 font-semibold">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-3 text-sm">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-md border text-xs ${
                item.done ? 'border-[#34C759] bg-[#34C759] text-white' : 'border-black/15'
              }`}
            >
              {item.done ? '✓' : ''}
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}

export function Setup() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Business Setup Assistant" /><EmptyReport /><JourneyNav /></>

  const s = report.setup

  return (
    <>
      <SectionHeader title="Business Setup Assistant" subtitle="Launch readiness checklist" />
      <div className="mb-8 flex flex-wrap items-center gap-8">
        <ScoreRing score={s.completionPercent} size={140} />
        <div>
          <p className="text-sm font-medium uppercase text-[#6B7280]">Launch Readiness</p>
          <p className="text-4xl font-bold">{s.completionPercent}%</p>
          <p className="mt-1 text-sm text-[#6B7280]">Complete formation, permits, and tooling</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Checklist title="Formation" items={s.formation} />
        <Checklist title="Permits & Licenses" items={s.permits} />
        <Checklist title="Insurance" items={s.insurance} />
        <Checklist title="Software Stack" items={s.software} />
      </div>

      <GlassCard className="mt-6">
        <h3 className="mb-3 font-semibold">POS Recommendations</h3>
        <div className="flex flex-wrap gap-2">
          {s.pos.map((p) => (
            <span key={p} className="rounded-full bg-[#007AFF]/10 px-4 py-2 text-sm font-medium text-[#007AFF]">
              {p}
            </span>
          ))}
        </div>
      </GlassCard>
      <JourneyNav />
    </>
  )
}

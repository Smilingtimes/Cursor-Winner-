import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, ProgressBar, EmptyReport } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

export function Roadmap() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="30-Day Launch Roadmap" /><EmptyReport /><JourneyNav /></>

  const r = report.launchRoadmap

  return (
    <>
      <SectionHeader title="30-Day Launch Roadmap" subtitle="Week-by-week execution plan" />
      <GlassCard className="mb-8">
        <div className="flex items-center justify-between">
          <span className="font-semibold">Overall completion</span>
          <span className="text-2xl font-bold">{r.completion}%</span>
        </div>
        <div className="mt-3">
          <ProgressBar value={r.completion} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {r.milestones.map((m) => (
            <span key={m} className="rounded-full bg-[#6E56CF]/10 px-3 py-1 text-xs font-semibold text-[#6E56CF]">
              {m}
            </span>
          ))}
        </div>
      </GlassCard>

      <div className="relative space-y-6 before:absolute before:left-6 before:top-0 before:h-full before:w-0.5 before:bg-black/5">
        {r.weeks.map((week) => (
          <div key={week.week} className="relative pl-16">
            <div className="absolute left-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#007AFF] text-xs font-bold text-white">
              W{week.week}
            </div>
            <GlassCard>
              <h3 className="font-bold">
                Week {week.week}: {week.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {week.tasks.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 text-sm">
                    <span
                      className={`h-5 w-5 rounded-md border flex items-center justify-center text-xs ${
                        t.done ? 'bg-[#34C759] border-[#34C759] text-white' : 'border-black/15'
                      }`}
                    >
                      {t.done ? '✓' : ''}
                    </span>
                    {t.label}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        ))}
      </div>
      <JourneyNav />
    </>
  )
}

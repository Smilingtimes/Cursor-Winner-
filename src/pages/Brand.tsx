import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, EmptyReport } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

export function Brand() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Brand Positioning Engine" /><EmptyReport /><JourneyNav /></>

  const b = report.brand

  return (
    <>
      <SectionHeader title="Brand Positioning Engine" subtitle="Strategy workspace" />
      <GlassCard className="bg-gradient-to-br from-white to-[#6E56CF]/5">
        <h3 className="text-xs font-bold uppercase text-[#6B7280]">Positioning Statement</h3>
        <p className="mt-3 text-xl font-medium leading-relaxed">{b.positioningStatement}</p>
      </GlassCard>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <GlassCard>
          <h3 className="text-sm font-semibold uppercase text-[#6B7280]">Unique Value Proposition</h3>
          <p className="mt-2 text-lg font-semibold">{b.uvp}</p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-sm font-semibold uppercase text-[#6B7280]">Brand Archetype</h3>
          <p className="mt-2 text-lg font-semibold text-[#6E56CF]">{b.archetype}</p>
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <h3 className="mb-3 font-semibold">Messaging Pillars</h3>
        <div className="flex flex-wrap gap-2">
          {b.pillars.map((p) => (
            <span key={p} className="rounded-2xl bg-[#007AFF]/10 px-4 py-2 text-sm font-semibold text-[#007AFF]">
              {p}
            </span>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-6">
        <h3 className="mb-2 font-semibold">Target Audience Profile</h3>
        <p className="text-[#6B7280]">{b.audience}</p>
      </GlassCard>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(['eliminate', 'reduce', 'raise', 'create'] as const).map((key) => (
          <GlassCard key={key}>
            <h3 className="mb-3 text-xs font-bold uppercase text-[#6B7280]">{key}</h3>
            <ul className="space-y-2 text-sm">
              {b.errc[key].map((x, i) => (
                <li key={i}>• {x}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-semibold">Brand Voice</h3>
          <div className="flex flex-wrap gap-2">
            {b.voice.map((v) => (
              <span key={v} className="rounded-full border border-black/8 px-3 py-1 text-sm">
                {v}
              </span>
            ))}
          </div>
        </GlassCard>
        <GlassCard>
          <h3 className="mb-3 font-semibold">Tagline Generator</h3>
          <ul className="space-y-2">
            {b.taglines.map((t, i) => (
              <li key={i} className="text-lg font-semibold italic text-[#111]">
                "{t}"
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
      <JourneyNav />
    </>
  )
}

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, MetricTile, EmptyReport } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

export function Pricing() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Pricing Intelligence" /><EmptyReport /><JourneyNav /></>

  const p = report.pricing
  const tiers = [p.budget, p.market, p.premium]

  return (
    <>
      <SectionHeader title="Pricing Intelligence" subtitle="Optimize price position for your market" />
      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((t, i) => (
          <GlassCard
            key={t.label}
            className={i === 1 ? 'ring-2 ring-[#007AFF]/30' : ''}
          >
            <span className="text-xs font-bold uppercase text-[#6B7280]">{t.label}</span>
            <p className="mt-2 text-2xl font-bold text-[#007AFF]">{t.price}</p>
            <p className="mt-2 text-sm text-[#6B7280]">{t.description}</p>
          </GlassCard>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Competitor Pricing Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={p.distribution}>
                <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Bar dataKey="count" fill="#6E56CF" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <MetricTile label="Pricing Confidence" value={p.confidence} suffix="%" accent="#007AFF" />
      </div>

      <GlassCard className="mt-6">
        <h3 className="mb-2 font-semibold">AI Pricing Strategy</h3>
        <p className="leading-relaxed text-[#6B7280]">{p.strategy}</p>
      </GlassCard>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <GlassCard>
          <h3 className="mb-3 font-semibold">Membership Recommendations</h3>
          <ul className="space-y-2 text-sm">{p.memberships.map((m, i) => <li key={i}>• {m}</li>)}</ul>
        </GlassCard>
        <GlassCard>
          <h3 className="mb-3 font-semibold">Package Recommendations</h3>
          <ul className="space-y-2 text-sm">{p.packages.map((m, i) => <li key={i}>• {m}</li>)}</ul>
        </GlassCard>
      </div>
      <JourneyNav />
    </>
  )
}

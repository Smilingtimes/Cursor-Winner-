import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'
import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, MetricTile, EmptyReport, ScoreRing } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

export function CustomerGap() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Customer Gap Analysis" /><EmptyReport /><JourneyNav /></>

  const c = report.customerGap
  const colors = ['#34C759', '#6B7280', '#FF3B30']

  return (
    <>
      <SectionHeader title="Customer Gap Analysis" subtitle="Review mining & sentiment intelligence" />
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard>
          <h3 className="mb-3 font-semibold text-[#FF3B30]">Customer Complaints</h3>
          <ul className="space-y-2 text-sm">{c.complaints.map((x, i) => <li key={i}>• {x}</li>)}</ul>
        </GlassCard>
        <GlassCard>
          <h3 className="mb-3 font-semibold text-[#007AFF]">Customer Desires</h3>
          <ul className="space-y-2 text-sm">{c.desires.map((x, i) => <li key={i}>• {x}</li>)}</ul>
        </GlassCard>
        <GlassCard>
          <h3 className="mb-3 font-semibold text-[#6E56CF]">Unmet Needs</h3>
          <ul className="space-y-2 text-sm">{c.unmetNeeds.map((x, i) => <li key={i}>• {x}</li>)}</ul>
        </GlassCard>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Sentiment Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={c.sentiments}>
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {c.sentiments.map((_, i) => (
                    <Cell key={i} fill={colors[i % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <div className="grid gap-4">
          <MetricTile label="Opportunity Score" value={c.opportunityScore} accent="#6E56CF" />
          <GlassCard>
            <h3 className="text-sm font-semibold uppercase text-[#6B7280]">Top Frustrations</h3>
            <ul className="mt-3 space-y-2">{c.topFrustrations.map((x, i) => <li key={i} className="text-sm">• {x}</li>)}</ul>
          </GlassCard>
          <GlassCard>
            <h3 className="text-sm font-semibold uppercase text-[#6B7280]">Top Opportunities</h3>
            <ul className="mt-3 space-y-2">{c.topOpportunities.map((x, i) => <li key={i} className="text-sm">• {x}</li>)}</ul>
          </GlassCard>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <h3 className="mb-2 font-semibold">AI Opportunity Summary</h3>
          <p className="text-[#6B7280] leading-relaxed">{c.unownedMarketSpace}</p>
        </GlassCard>
        <GlassCard className="flex flex-col items-center">
          <h3 className="text-sm font-medium uppercase text-[#6B7280]">Opportunity Score</h3>
          <ScoreRing score={c.opportunityScore} />
          <p className="mt-4 text-center text-xs font-bold uppercase tracking-wider text-[#6E56CF]">
            Unowned Market Space
          </p>
        </GlassCard>
      </div>
      <JourneyNav />
    </>
  )
}

import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, InsightPanel, EmptyReport } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

export function Competitive() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Competitive Intelligence" /><EmptyReport /><JourneyNav /></>

  const c = report.competitive

  return (
    <>
      <SectionHeader title="Competitive Intelligence" subtitle="Benchmarks, positioning, and SWOT" />
      <GlassCard className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 text-xs uppercase text-[#6B7280]">
              <th className="pb-3 pr-4">Business</th>
              <th className="pb-3 pr-4">Rating</th>
              <th className="pb-3 pr-4">Reviews</th>
              <th className="pb-3 pr-4">Price Tier</th>
              <th className="pb-3 pr-4">Strength</th>
              <th className="pb-3">Weakness</th>
            </tr>
          </thead>
          <tbody>
            {c.competitorRows.map((row) => (
              <tr key={row.business} className="border-b border-black/5">
                <td className="py-3 font-medium">{row.business}</td>
                <td className="py-3">{row.rating}</td>
                <td className="py-3">{row.reviewCount}</td>
                <td className="py-3">{row.priceTier}</td>
                <td className="py-3 text-[#34C759]">{row.strength}</td>
                <td className="py-3 text-[#FF3B30]">{row.weakness}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Positioning Matrix</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <XAxis type="number" dataKey="x" name="Price" unit="" domain={[0, 100]} />
                <YAxis type="number" dataKey="y" name="Quality" domain={[0, 100]} />
                <ZAxis range={[80, 400]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter data={c.positioningMatrix} fill="#6E56CF" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard className="bg-gradient-to-br from-[#007AFF]/5 to-[#6E56CF]/5">
          <h3 className="mb-2 font-semibold">Competitive Advantage</h3>
          <p className="leading-relaxed text-[#111]">{c.advantage}</p>
        </GlassCard>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(['strengths', 'weaknesses', 'opportunities', 'threats'] as const).map((key) => (
          <GlassCard key={key}>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#6B7280]">{key}</h3>
            <ul className="space-y-2 text-sm">
              {c.swot[key].map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>

      <div className="mt-6">
        <InsightPanel title="AI Recommendations" items={c.recommendations} />
      </div>
      <JourneyNav />
    </>
  )
}

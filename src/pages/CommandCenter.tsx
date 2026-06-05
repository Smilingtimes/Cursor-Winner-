import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useReport } from '@/hooks/useReport'
import { loadReport } from '@/lib/storage'
import { loadSampleAnalysis } from '@/lib/sampleReport'
import {
  SectionHeader,
  GlassCard,
  MetricTile,
  VerdictBadge,
  InsightPanel,
  EmptyReport,
} from '@/components/ui/Primitives'
import { PrimaryButton } from '@/components/ui/Primitives'
import { SaveBusinessButton } from '@/components/ui/SaveBusinessButton'

export function CommandCenter() {
  const { report, refresh } = useReport()

  useEffect(() => {
    if (!loadReport()) {
      loadSampleAnalysis()
      refresh()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- demo seed once
  }, [])

  if (!report) {
    return (
      <>
        <SectionHeader title="AI Executive Command Center" />
        <EmptyReport message="Loading sample executive report..." />
      </>
    )
  }

  const s = report.scores
  const radar = [
    { subject: 'Market', score: s.marketOpportunity },
    { subject: 'Demand', score: s.demand },
    { subject: 'Competition', score: 100 - s.competition },
    { subject: 'Pricing', score: s.pricingPotential },
    { subject: 'Financial', score: s.financialFeasibility },
    { subject: 'Brand', score: s.brandDifferentiation },
    { subject: 'Launch', score: s.launchReadiness },
  ]

  const actions = [
    ...report.competitive.recommendations.slice(0, 2),
    ...report.pricing.memberships.slice(0, 1).map((m) => `Launch: ${m}`),
    report.launchRoadmap.milestones[0] ? `Milestone: ${report.launchRoadmap.milestones[0]}` : '',
  ].filter(Boolean)

  return (
    <div className="pb-16">
      <SectionHeader
        title="AI Executive Command Center"
        subtitle={`Strategic overview for ${report.businessName}`}
        action={<SaveBusinessButton />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricTile label="Market Opportunity" value={s.marketOpportunity} accent="#007AFF" />
        <MetricTile label="Competition" value={s.competition} accent="#6E56CF" />
        <MetricTile label="Pricing Potential" value={s.pricingPotential} accent="#007AFF" />
        <MetricTile label="Financial Feasibility" value={s.financialFeasibility} accent="#34C759" />
        <MetricTile label="Brand Differentiation" value={s.brandDifferentiation} accent="#6E56CF" />
        <MetricTile label="Launch Readiness" value={s.launchReadiness} accent="#FF9500" />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Performance Radar</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radar} outerRadius="72%">
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6B7280' }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#9CA3AF' }} angle={90} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #E5E7EB', fontSize: 12 }}
                  formatter={(v) => [`${v}/100`, 'Score']}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.35}
                  strokeWidth={2}
                  dot
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="flex flex-col items-center justify-center gap-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-[#6B7280]">
              Final Verdict
            </p>
            <VerdictBadge decision={report.verdict.decision} confidence={report.verdict.confidence} />
          </motion.div>
          <GlassCard className="w-full">
            <h3 className="mb-2 font-semibold">AI Summary</h3>
            <p className="leading-relaxed text-[#6B7280]">{report.verdict.summary}</p>
          </GlassCard>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <InsightPanel title="Key Insights" items={report.marketValidation.insights} />
        <InsightPanel title="Recommended Actions" items={actions} variant="success" />
      </div>

      <div className="mt-10 text-center">
        <PrimaryButton to="/intake">Analyze Another Business</PrimaryButton>
      </div>
    </div>
  )
}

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
  AiBadge,
  ScoreBar,
  CitationList,
} from '@/components/ui/Primitives'
import { Icon } from '@/components/ui/Icon'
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
        <SectionHeader title="Investor Command Center" />
        <EmptyReport message="Loading sample investment memo..." />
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

  const inv = report.investorScores
  const v = report.verdict

  return (
    <div className="pb-16">
      <SectionHeader
        title="Investor Command Center"
        subtitle={`Investment memo for ${report.businessName}`}
        action={<SaveBusinessButton />}
      />

      {/* Verdict + funding hero */}
      <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center gap-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
            Final Verdict
          </span>
          <VerdictBadge decision={v.decision} confidence={v.confidence} />
        </motion.div>

        <GlassCard ai className="flex flex-col justify-center">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-on-surface">Executive Summary</h3>
            <AiBadge />
          </div>
          <p className="leading-relaxed text-on-surface-variant">{v.summary}</p>
          {report.fundingAsk && (
            <div className="mt-4 flex flex-wrap gap-6 border-t border-outline-variant/20 pt-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  Funding Ask
                </p>
                <p className="text-2xl font-bold text-on-surface">{report.fundingAsk.amount}</p>
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  Use of Funds
                </p>
                <p className="text-sm text-on-surface-variant">{report.fundingAsk.use}</p>
              </div>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Reasons / Risks / Next steps */}
      {(v.reasons?.length || v.risks?.length || v.nextSteps?.length) && (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {v.reasons?.length ? (
            <VerdictColumn icon="trending_up" tone="success" title="Why" items={v.reasons} />
          ) : null}
          {v.risks?.length ? (
            <VerdictColumn icon="warning" tone="risk" title="Key Risks" items={v.risks} />
          ) : null}
          {v.nextSteps?.length ? (
            <VerdictColumn icon="flag" tone="default" title="Required Next Steps" items={v.nextSteps} />
          ) : null}
        </div>
      )}

      {/* Performance scores */}
      <h2 className="mb-4 mt-10 text-lg font-bold text-on-surface">Performance Scores</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <MetricTile label="Market Opportunity" value={s.marketOpportunity} accent="#3B82F6" />
        <MetricTile label="Competition" value={s.competition} accent="#6E56CF" />
        <MetricTile label="Pricing Potential" value={s.pricingPotential} accent="#3B82F6" />
        <MetricTile label="Financial Feasibility" value={s.financialFeasibility} accent="#10B981" />
        <MetricTile label="Brand Differentiation" value={s.brandDifferentiation} accent="#6E56CF" />
        <MetricTile label="Launch Readiness" value={s.launchReadiness} accent="#F59E0B" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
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
                  formatter={(val) => [`${val}/100`, 'Score']}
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

        {inv ? (
          <GlassCard ai>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold text-on-surface">Investor Scorecard</h3>
              <AiBadge label="Venture Analysis" />
            </div>
            <div className="space-y-4">
              <ScoreBar label="Investment Attractiveness" value={inv.attractiveness} />
              <ScoreBar label="Capital Efficiency" value={inv.capitalEfficiency} />
              <ScoreBar label="Scalability" value={inv.scalability} />
              <ScoreBar label="Risk" value={inv.risk} invert />
              <ScoreBar label="Defensibility" value={inv.defensibility} />
            </div>
            <p className="mt-4 border-t border-outline-variant/20 pt-3 text-sm text-on-surface-variant">
              {inv.summary}
            </p>
          </GlassCard>
        ) : (
          <InsightPanel title="Key Insights" items={report.marketValidation.insights} />
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <InsightPanel title="Key Insights" items={report.marketValidation.insights} />
        <InsightPanel
          title="Strategic Recommendations"
          items={report.competitive.recommendations}
          variant="success"
        />
      </div>

      <div className="mt-8">
        <CitationList citations={report.citations} />
      </div>
    </div>
  )
}

function VerdictColumn({
  icon,
  title,
  items,
  tone,
}: {
  icon: string
  title: string
  items: string[]
  tone: 'success' | 'risk' | 'default'
}) {
  const accent =
    tone === 'success' ? '#10B981' : tone === 'risk' ? '#EF4444' : '#3B82F6'
  return (
    <GlassCard className="border-l-4" style={{ borderLeftColor: accent }}>
      <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        <Icon name={icon} size={16} style={{ color: accent }} />
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="text-sm leading-relaxed text-on-surface">
            {it}
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}

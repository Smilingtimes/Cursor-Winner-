import { useReport } from '@/hooks/useReport'
import {
  SectionHeader,
  MetricTile,
  GlassCard,
  InsightPanel,
  ScoreRing,
  EmptyReport,
  CompetitorMap,
  PageExportButton,
} from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'
import { GoogleMapEmbed } from '@/components/maps/GoogleMapEmbed'
import { FallbackBanner } from '@/components/ui/FallbackBanner'

export function MarketValidation() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Market Validation" /><EmptyReport /><JourneyNav /></>

  const m = report.marketValidation
  const s = report.scores

  return (
    <>
      <SectionHeader
        title="Market Validation"
        subtitle={`Real-time analysis for ${report.businessName}`}
        action={<PageExportButton />}
      />
      <FallbackBanner />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile label="Market Opportunity" value={s.marketOpportunity} accent="#0058bc" large />
        <MetricTile label="Demand Score" value={s.demand} accent="#34C759" />
        <MetricTile label="Competition Score" value={s.competition} accent="#6E56CF" />
        <MetricTile label="Risk Score" value={s.risk} accent="#FF9500" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GlassCard>
            <h3 className="mb-4 font-semibold">Competitor Map</h3>
            <GoogleMapEmbed center={report.center} places={report.places} />
            <div className="mt-4">
              <CompetitorMap places={report.places} center={report.center} />
            </div>
          </GlassCard>
        </div>
        <GlassCard className="flex flex-col items-center justify-center">
          <h3 className="mb-4 text-sm font-medium uppercase text-[#6B7280]">Opportunity Score</h3>
          <ScoreRing score={s.marketOpportunity} size={160} />
          <p className="mt-4 text-center text-sm font-semibold text-[#34C759]">
            {m.shouldEnter ? '✓ Favorable entry conditions' : '⚠ Proceed with caution'}
          </p>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile label="Competitors Nearby" value={m.competitorsNearby} />
        <MetricTile label="Average Ratings" value={m.avgRating} />
        <MetricTile label="Review Volume" value={m.reviewVolume.toLocaleString()} />
        <GlassCard>
          <span className="text-xs font-medium uppercase text-[#6B7280]">Market Saturation</span>
          <p className="mt-2 text-sm font-medium">{m.saturation}</p>
        </GlassCard>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <InsightPanel title="Should Enter Market?" items={m.insights} variant="success" />
        <InsightPanel title="Market Gaps" items={m.gaps} />
        <InsightPanel title="Demand Signals" items={m.demandSignals} variant="success" />
        <InsightPanel title="Risk Factors" items={m.riskFactors} variant="risk" />
      </div>
      <JourneyNav />
    </>
  )
}

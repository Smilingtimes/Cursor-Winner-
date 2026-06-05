import type { Report, PlaceInput } from './schema'

function num(v: unknown, fallback = 0): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback
}

function coercePlaces(places: unknown[]): PlaceInput[] {
  return places.slice(0, 15).map((p, i) => {
    const o = (p ?? {}) as Record<string, unknown>
    return {
      placeId: String(o.placeId ?? `place-${i}`),
      name: String(o.name ?? `Competitor ${i + 1}`),
      lat: num(o.lat),
      lng: num(o.lng),
      rating: num(o.rating, 4),
      reviewCount: num(o.reviewCount, 0),
      priceLevel: typeof o.priceLevel === 'number' ? o.priceLevel : null,
      address: String(o.address ?? ''),
    }
  })
}

/**
 * Build a complete, schema-valid report. Used both as a base layer that AI
 * sections are merged over (so a partial AI response never crashes to demo
 * mode) and as a last-resort fallback. Values are derived from real Maps data
 * where possible and clearly conservative otherwise.
 */
export function buildSkeleton(
  intake: Record<string, unknown>,
  places: unknown[],
  center: { lat: number; lng: number },
): Report {
  const p = coercePlaces(places)
  const competitorsNearby = p.length
  const reviewVolume = p.reduce((s, x) => s + x.reviewCount, 0)
  const avgRating = p.length ? Math.round((p.reduce((s, x) => s + x.rating, 0) / p.length) * 10) / 10 : 4.1
  const businessName = String(intake.businessName || intake.businessType || 'Your business')
  const businessType = String(intake.businessType || 'local business')
  const city = String(intake.city || 'your city')
  const state = String(intake.state || '')
  const location = [city, state].filter(Boolean).join(', ')

  return {
    generatedAt: new Date().toISOString(),
    businessName,
    center,
    places: p,
    scores: {
      marketOpportunity: 60,
      demand: 58,
      competition: 55,
      risk: 45,
      pricingPotential: 60,
      financialFeasibility: 55,
      brandDifferentiation: 55,
      launchReadiness: 40,
    },
    marketValidation: {
      shouldEnter: true,
      saturation: `Estimated from ${competitorsNearby} nearby competitors in ${location}. Live analysis pending.`,
      insights: [`Analysis of ${businessType} in ${location} is being finalized.`],
      gaps: ['Detailed gap analysis pending live research.'],
      demandSignals: [`${competitorsNearby} comparable competitors detected within the trade area.`],
      riskFactors: ['Competitive intensity to be confirmed with live data.'],
      avgRating,
      reviewVolume,
      competitorsNearby,
    },
    customerGap: {
      complaints: ['Live review mining pending.'],
      desires: ['Live review mining pending.'],
      unmetNeeds: ['Live review mining pending.'],
      sentiments: [
        { label: 'Positive', value: 55 },
        { label: 'Neutral', value: 30 },
        { label: 'Negative', value: 15 },
      ],
      topFrustrations: ['Pending live analysis.'],
      topOpportunities: ['Pending live analysis.'],
      opportunityScore: 60,
      unownedMarketSpace: `White-space positioning for ${businessName} in ${location} is being analyzed.`,
    },
    competitive: {
      competitorRows: p.slice(0, 5).map((x) => ({
        business: x.name,
        rating: x.rating || avgRating,
        reviewCount: x.reviewCount,
        priceTier: x.priceLevel ? '$'.repeat(Math.max(1, x.priceLevel)) : '$$',
        strength: 'Established local presence.',
        weakness: 'Differentiation opportunity pending review analysis.',
      })),
      positioningMatrix: p.slice(0, 5).map((x, i) => ({ name: x.name, x: 40 + i * 8, y: 50 })),
      advantage: `Positioning advantage for ${businessName} pending live analysis.`,
      swot: {
        strengths: ['Fresh concept tailored to the local market.'],
        weaknesses: ['New entrant with no operating history.'],
        opportunities: ['Unmet customer needs in the trade area.'],
        threats: ['Established incumbents.'],
      },
      recommendations: ['Detailed recommendations pending live research.'],
    },
    pricing: {
      budget: { label: 'Budget', price: '$', description: 'Entry tier — pending live analysis.' },
      market: { label: 'Market', price: '$$', description: 'Recommended anchor tier — pending live analysis.' },
      premium: { label: 'Premium', price: '$$$', description: 'Premium tier — pending live analysis.' },
      distribution: [
        { range: '$', count: 1 },
        { range: '$$', count: Math.max(1, Math.round(competitorsNearby / 2)) },
        { range: '$$$', count: 1 },
      ],
      confidence: 50,
      strategy: `Value-based pricing for ${businessType} in ${location} pending live analysis.`,
      memberships: ['Membership models pending live analysis.'],
      packages: ['Package recommendations pending live analysis.'],
    },
    setup: {
      formation: [{ label: `Register business entity in ${state || 'your state'}`, done: false }],
      permits: [{ label: 'Local operating & health permits', done: false }],
      insurance: [{ label: 'General liability insurance', done: false }],
      software: [{ label: 'POS + accounting software', done: false }],
      pos: ['POS recommendation pending business-type analysis.'],
      completionPercent: 0,
    },
    financial: {
      startupCost: String(intake.startupBudget || 'Pending'),
      monthlyExpenses: 'Pending live analysis',
      revenueForecast: 'Pending live analysis',
      breakEven: 'Pending live analysis',
      cashFlowSeries: Array.from({ length: 6 }, (_, i) => ({
        month: `M${i + 1}`,
        revenue: 0,
        expenses: 0,
      })),
      expenseBreakdown: [
        { name: 'Rent', value: 30 },
        { name: 'Labor', value: 30 },
        { name: 'COGS', value: 25 },
        { name: 'Other', value: 15 },
      ],
      healthScore: 50,
      insights: ['Itemized financials pending live analysis.'],
    },
    brand: {
      positioningStatement: `Positioning for ${businessName} pending live analysis.`,
      uvp: 'Unique value proposition pending live analysis.',
      archetype: 'Pending',
      pillars: ['Pending live analysis.'],
      audience: `Target audience in ${location} pending live analysis.`,
      errc: {
        eliminate: ['Pending'],
        reduce: ['Pending'],
        raise: ['Pending'],
        create: ['Pending'],
      },
      voice: ['Pending'],
      taglines: ['Pending live analysis.'],
    },
    launchRoadmap: {
      weeks: Array.from({ length: 4 }, (_, i) => ({
        week: i + 1,
        title: `Week ${i + 1}`,
        tasks: [{ id: `w${i + 1}-1`, label: 'Task pending live analysis.', done: false }],
      })),
      milestones: ['Milestones pending live analysis.'],
      completion: 0,
    },
    verdict: {
      decision: 'PIVOT',
      confidence: 50,
      summary: `Live investment analysis for ${businessName} in ${location} is being finalized.`,
      reasons: ['Analysis in progress.'],
      risks: ['Analysis in progress.'],
      nextSteps: ['Re-run analysis for full investor memo.'],
    },
    investorScores: {
      attractiveness: 55,
      capitalEfficiency: 55,
      scalability: 50,
      risk: 50,
      defensibility: 50,
      summary: 'Investor analysis pending live research.',
    },
    fundingAsk: {
      amount: String(intake.startupBudget || 'Pending'),
      use: 'Use of funds pending live analysis.',
      milestones: ['Pending live analysis.'],
    },
    citations: [],
  }
}

import { z } from 'zod'

export const reportSchema = z.object({
  generatedAt: z.string(),
  businessName: z.string(),
  center: z.object({ lat: z.number(), lng: z.number() }),
  places: z.array(
    z.object({
      placeId: z.string(),
      name: z.string(),
      lat: z.number(),
      lng: z.number(),
      rating: z.number(),
      reviewCount: z.number(),
      priceLevel: z.number().nullable(),
      address: z.string(),
    }),
  ),
  scores: z.object({
    marketOpportunity: z.number(),
    demand: z.number(),
    competition: z.number(),
    risk: z.number(),
    pricingPotential: z.number(),
    financialFeasibility: z.number(),
    brandDifferentiation: z.number(),
    launchReadiness: z.number(),
  }),
  marketValidation: z.object({
    shouldEnter: z.boolean(),
    saturation: z.string(),
    insights: z.array(z.string()),
    gaps: z.array(z.string()),
    demandSignals: z.array(z.string()),
    riskFactors: z.array(z.string()),
    avgRating: z.number(),
    reviewVolume: z.number(),
    competitorsNearby: z.number(),
  }),
  customerGap: z.object({
    complaints: z.array(z.string()),
    desires: z.array(z.string()),
    unmetNeeds: z.array(z.string()),
    sentiments: z.array(z.object({ label: z.string(), value: z.number() })),
    topFrustrations: z.array(z.string()),
    topOpportunities: z.array(z.string()),
    opportunityScore: z.number(),
    unownedMarketSpace: z.string(),
  }),
  competitive: z.object({
    competitorRows: z.array(
      z.object({
        business: z.string(),
        rating: z.number(),
        reviewCount: z.number(),
        priceTier: z.string(),
        strength: z.string(),
        weakness: z.string(),
      }),
    ),
    positioningMatrix: z.array(z.object({ name: z.string(), x: z.number(), y: z.number() })),
    advantage: z.string(),
    swot: z.object({
      strengths: z.array(z.string()),
      weaknesses: z.array(z.string()),
      opportunities: z.array(z.string()),
      threats: z.array(z.string()),
    }),
    recommendations: z.array(z.string()),
  }),
  pricing: z.object({
    budget: z.object({ label: z.string(), price: z.string(), description: z.string() }),
    market: z.object({ label: z.string(), price: z.string(), description: z.string() }),
    premium: z.object({ label: z.string(), price: z.string(), description: z.string() }),
    distribution: z.array(z.object({ range: z.string(), count: z.number() })),
    confidence: z.number(),
    strategy: z.string(),
    memberships: z.array(z.string()),
    packages: z.array(z.string()),
  }),
  setup: z.object({
    formation: z.array(z.object({ label: z.string(), done: z.boolean() })),
    permits: z.array(z.object({ label: z.string(), done: z.boolean() })),
    insurance: z.array(z.object({ label: z.string(), done: z.boolean() })),
    software: z.array(z.object({ label: z.string(), done: z.boolean() })),
    pos: z.array(z.string()),
    completionPercent: z.number(),
  }),
  financial: z.object({
    startupCost: z.string(),
    monthlyExpenses: z.string(),
    revenueForecast: z.string(),
    breakEven: z.string(),
    cashFlowSeries: z.array(
      z.object({ month: z.string(), revenue: z.number(), expenses: z.number() }),
    ),
    expenseBreakdown: z.array(z.object({ name: z.string(), value: z.number() })),
    healthScore: z.number(),
    insights: z.array(z.string()),
  }),
  brand: z.object({
    positioningStatement: z.string(),
    uvp: z.string(),
    archetype: z.string(),
    pillars: z.array(z.string()),
    audience: z.string(),
    errc: z.object({
      eliminate: z.array(z.string()),
      reduce: z.array(z.string()),
      raise: z.array(z.string()),
      create: z.array(z.string()),
    }),
    voice: z.array(z.string()),
    taglines: z.array(z.string()),
  }),
  launchRoadmap: z.object({
    weeks: z.array(
      z.object({
        week: z.number(),
        title: z.string(),
        tasks: z.array(z.object({ id: z.string(), label: z.string(), done: z.boolean() })),
      }),
    ),
    milestones: z.array(z.string()),
    completion: z.number(),
  }),
  verdict: z.object({
    decision: z.enum(['GO', 'PIVOT', 'AVOID']),
    confidence: z.number(),
    summary: z.string(),
    reasons: z.array(z.string()).optional(),
    risks: z.array(z.string()).optional(),
    nextSteps: z.array(z.string()).optional(),
  }),
  investorScores: z
    .object({
      attractiveness: z.number(),
      capitalEfficiency: z.number(),
      scalability: z.number(),
      risk: z.number(),
      defensibility: z.number(),
      summary: z.string(),
    })
    .optional(),
  fundingAsk: z
    .object({
      amount: z.string(),
      use: z.string(),
      milestones: z.array(z.string()),
    })
    .optional(),
  citations: z
    .array(z.object({ title: z.string(), url: z.string() }))
    .optional(),
})

export type Report = z.infer<typeof reportSchema>
export type PlaceInput = Report['places'][number]

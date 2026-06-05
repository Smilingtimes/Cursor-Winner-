export interface PlaceCompetitor {
  placeId: string
  name: string
  lat: number
  lng: number
  rating: number
  reviewCount: number
  priceLevel: number | null
  address: string
}

export interface Scores {
  marketOpportunity: number
  demand: number
  competition: number
  risk: number
  pricingPotential: number
  financialFeasibility: number
  brandDifferentiation: number
  launchReadiness: number
}

export interface BusinessReport {
  generatedAt: string
  businessName: string
  center: { lat: number; lng: number }
  places: PlaceCompetitor[]
  scores: Scores
  marketValidation: {
    shouldEnter: boolean
    saturation: string
    insights: string[]
    gaps: string[]
    demandSignals: string[]
    riskFactors: string[]
    avgRating: number
    reviewVolume: number
    competitorsNearby: number
  }
  customerGap: {
    complaints: string[]
    desires: string[]
    unmetNeeds: string[]
    sentiments: { label: string; value: number }[]
    topFrustrations: string[]
    topOpportunities: string[]
    opportunityScore: number
    unownedMarketSpace: string
  }
  competitive: {
    competitorRows: {
      business: string
      rating: number
      reviewCount: number
      priceTier: string
      strength: string
      weakness: string
    }[]
    positioningMatrix: { name: string; x: number; y: number }[]
    advantage: string
    swot: { strengths: string[]; weaknesses: string[]; opportunities: string[]; threats: string[] }
    recommendations: string[]
  }
  pricing: {
    budget: { label: string; price: string; description: string }
    market: { label: string; price: string; description: string }
    premium: { label: string; price: string; description: string }
    distribution: { range: string; count: number }[]
    confidence: number
    strategy: string
    memberships: string[]
    packages: string[]
  }
  setup: {
    formation: { label: string; done: boolean }[]
    permits: { label: string; done: boolean }[]
    insurance: { label: string; done: boolean }[]
    software: { label: string; done: boolean }[]
    pos: string[]
    completionPercent: number
  }
  financial: {
    startupCost: string
    monthlyExpenses: string
    revenueForecast: string
    breakEven: string
    cashFlowSeries: { month: string; revenue: number; expenses: number }[]
    expenseBreakdown: { name: string; value: number }[]
    healthScore: number
    insights: string[]
  }
  brand: {
    positioningStatement: string
    uvp: string
    archetype: string
    pillars: string[]
    audience: string
    errc: { eliminate: string[]; reduce: string[]; raise: string[]; create: string[] }
    voice: string[]
    taglines: string[]
  }
  launchRoadmap: {
    weeks: {
      week: number
      title: string
      tasks: { id: string; label: string; done: boolean }[]
    }[]
    milestones: string[]
    completion: number
  }
  verdict: {
    decision: 'GO' | 'PIVOT' | 'AVOID'
    confidence: number
    summary: string
    reasons?: string[]
    risks?: string[]
    nextSteps?: string[]
  }
  investorScores?: {
    attractiveness: number
    capitalEfficiency: number
    scalability: number
    risk: number
    defensibility: number
    summary: string
  }
  fundingAsk?: {
    amount: string
    use: string
    milestones: string[]
  }
  citations?: { title: string; url: string }[]
}

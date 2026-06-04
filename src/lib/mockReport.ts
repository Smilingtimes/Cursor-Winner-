import type { Intake } from '@/types/intake'
import type { BusinessReport, PlaceCompetitor } from '@/types/report'

export function mockPlaces(intake: Intake): PlaceCompetitor[] {
  const names = ['Bean & Brew', 'Corner Café', 'Urban Grind', 'Morning Ritual', 'The Daily Cup', 'Steam & Leaf']
  return names.map((name, i) => ({
    placeId: `mock-${i}`,
    name,
    lat: 40.71 + i * 0.008,
    lng: -74.0 + i * 0.006,
    rating: 3.8 + (i % 3) * 0.4,
    reviewCount: 120 + i * 85,
    priceLevel: (i % 3) + 1,
    address: `${100 + i * 10} Main St, ${intake.city || 'Downtown'}`,
  }))
}

export function generateMockReport(intake: Intake, places: PlaceCompetitor[]): BusinessReport {
  const name = intake.businessName || 'Your Business'
  const avg = places.length
    ? places.reduce((s, p) => s + p.rating, 0) / places.length
    : 4.1

  return {
    generatedAt: new Date().toISOString(),
    businessName: name,
    center: { lat: 40.7128, lng: -74.006 },
    places,
    scores: {
      marketOpportunity: 82,
      demand: 78,
      competition: 45,
      risk: 32,
      pricingPotential: 76,
      financialFeasibility: 71,
      brandDifferentiation: 68,
      launchReadiness: 74,
    },
    marketValidation: {
      shouldEnter: true,
      saturation: 'Moderate — room for differentiated positioning',
      insights: [
        'Strong weekday morning traffic patterns in your radius',
        'Review velocity growing 12% YoY for comparable concepts',
        'Gap in premium experiential offerings vs. commodity coffee',
      ],
      gaps: ['Limited late-night options', 'Weak loyalty programs among incumbents', 'Inconsistent mobile ordering'],
      demandSignals: ['High search interest for specialty drinks', 'Growing remote-work daytime population'],
      riskFactors: ['3 well-rated competitors within 0.5 mi', 'Rising commercial lease rates'],
      avgRating: Math.round(avg * 10) / 10,
      reviewVolume: places.reduce((s, p) => s + p.reviewCount, 0),
      competitorsNearby: places.length,
    },
    customerGap: {
      complaints: ['Slow service at peak hours', 'Limited dietary options', 'Noisy seating'],
      desires: ['Faster mobile pickup', 'Local roaster transparency', 'Quiet work zones'],
      unmetNeeds: ['Subscription coffee plans', 'Evening community events', 'Better dairy-free menu'],
      sentiments: [
        { label: 'Positive', value: 52 },
        { label: 'Neutral', value: 28 },
        { label: 'Negative', value: 20 },
      ],
      topFrustrations: ['Long wait times', 'Inconsistent quality', 'Parking difficulty'],
      topOpportunities: ['Premium morning ritual', 'Loyalty & subscriptions', 'Curated local partnerships'],
      opportunityScore: 79,
      unownedMarketSpace:
        'A design-forward, community-led café with transparent sourcing and a quiet cowork zone — underserved in your radius.',
    },
    competitive: {
      competitorRows: places.slice(0, 6).map((p, i) => ({
        business: p.name,
        rating: p.rating,
        reviewCount: p.reviewCount,
        priceTier: ['$', '$$', '$$$'][i % 3],
        strength: ['Location', 'Brand loyalty', 'Speed', 'Menu depth', 'Ambiance', 'Price'][i],
        weakness: ['Limited hours', 'Dated interior', 'Weak digital', 'Parking', 'Staff turnover', 'Generic menu'][i],
      })),
      positioningMatrix: places.slice(0, 5).map((p, i) => ({
        name: p.name,
        x: 30 + i * 14,
        y: 40 + (5 - i) * 10,
      })),
      advantage: `${name} can win on experience, transparency, and a focused premium daypart strategy.`,
      swot: {
        strengths: ['Clear concept', 'Strong unit economics potential', 'Differentiated brand story'],
        weaknesses: ['New entrant', 'Capital intensity', 'Talent recruitment'],
        opportunities: ['Underserved premium segment', 'Partnerships with local roasters', 'Corporate catering'],
        threats: ['Established incumbents', 'Lease cost inflation', 'Labor market pressure'],
      },
      recommendations: [
        'Anchor on morning daypart with subscription offering',
        'Invest in interior distinctiveness vs. nearest competitor',
        'Launch with aggressive local PR and founder story',
      ],
    },
    pricing: {
      budget: { label: 'Budget', price: '$3.50–$5', description: 'Compete on value drinks and combo deals' },
      market: { label: 'Market Average', price: '$5–$7.50', description: 'Align with local specialty café norms' },
      premium: { label: 'Premium', price: '$8–$12', description: 'Single-origin pours and signature craft lattes' },
      distribution: [
        { range: '$3-5', count: 2 },
        { range: '$5-7', count: 4 },
        { range: '$7-10', count: 3 },
        { range: '$10+', count: 1 },
      ],
      confidence: 84,
      strategy:
        'Lead with market-tier core menu; use premium pours and memberships to lift ARPU without alienating foot traffic.',
      memberships: ['Monthly coffee pass ($49)', 'Founding member 20% off launch month'],
      packages: ['Morning commuter bundle', 'Remote work day pass with refill'],
    },
    setup: {
      formation: [
        { label: 'Form LLC', done: false },
        { label: 'Obtain EIN', done: false },
        { label: 'Open business bank account', done: false },
      ],
      permits: [
        { label: 'Business license', done: false },
        { label: 'Food service permit', done: false },
        { label: 'Health inspection', done: false },
      ],
      insurance: [
        { label: 'General liability', done: false },
        { label: 'Workers compensation', done: false },
      ],
      software: [
        { label: 'Accounting (QuickBooks)', done: false },
        { label: 'Scheduling (Homebase)', done: false },
        { label: 'Inventory management', done: false },
      ],
      pos: ['Square for Restaurants', 'Toast (if full kitchen)', 'Clover (multi-location)'],
      completionPercent: 12,
    },
    financial: {
      startupCost: '$185,000 – $240,000',
      monthlyExpenses: '$28,500',
      revenueForecast: '$42,000/mo by month 6',
      breakEven: 'Month 14–16',
      cashFlowSeries: [
        { month: 'M1', revenue: 8000, expenses: 32000 },
        { month: 'M2', revenue: 14000, expenses: 30000 },
        { month: 'M3', revenue: 22000, expenses: 29000 },
        { month: 'M4', revenue: 28000, expenses: 28500 },
        { month: 'M5', revenue: 34000, expenses: 28000 },
        { month: 'M6', revenue: 42000, expenses: 27500 },
      ],
      expenseBreakdown: [
        { name: 'Rent', value: 35 },
        { name: 'Labor', value: 32 },
        { name: 'COGS', value: 18 },
        { name: 'Marketing', value: 8 },
        { name: 'Other', value: 7 },
      ],
      healthScore: 71,
      insights: [
        'Maintain 6 months operating reserve at launch',
        'Target 68% gross margin on beverage-led menu',
        'Break-even achievable with 180–210 daily transactions',
      ],
    },
    brand: {
      positioningStatement: `${name} is the neighborhood's calm, design-forward café for people who want exceptional coffee without the chaos.`,
      uvp: 'Transparent sourcing, quiet work zones, and a morning ritual worth showing up for.',
      archetype: 'The Caregiver + Creator',
      pillars: ['Craft', 'Calm', 'Community', 'Transparency'],
      audience: `${intake.audience || 'Urban professionals'} aged ${intake.ageRange} with ${intake.incomeRange} household income.`,
      errc: {
        eliminate: ['Generic commodity positioning', 'Cluttered menus'],
        reduce: ['Peak-hour friction', 'Noise levels'],
        raise: ['Bean transparency', 'Interior design quality'],
        create: ['Quiet cowork zone', 'Local roaster residency program'],
      },
      voice: ['Warm', 'Knowledgeable', 'Unhurried', 'Local'],
      taglines: ['Slow down. Sip better.', 'Your morning, elevated.', 'Coffee with intention.'],
    },
    launchRoadmap: {
      weeks: [
        {
          week: 1,
          title: 'Validation',
          tasks: [
            { id: '1', label: 'Finalize concept positioning', done: true },
            { id: '2', label: 'Validate pricing with 20 customer interviews', done: false },
            { id: '3', label: 'Secure letter of intent on location', done: false },
          ],
        },
        {
          week: 2,
          title: 'Setup',
          tasks: [
            { id: '4', label: 'File LLC and EIN', done: false },
            { id: '5', label: 'Submit permit applications', done: false },
            { id: '6', label: 'Select POS and vendors', done: false },
          ],
        },
        {
          week: 3,
          title: 'Marketing',
          tasks: [
            { id: '7', label: 'Launch pre-opening Instagram', done: false },
            { id: '8', label: 'Founding member waitlist', done: false },
            { id: '9', label: 'Local press outreach', done: false },
          ],
        },
        {
          week: 4,
          title: 'Launch',
          tasks: [
            { id: '10', label: 'Soft opening for neighbors', done: false },
            { id: '11', label: 'Grand opening event', done: false },
            { id: '12', label: 'Post-launch review mining', done: false },
          ],
        },
      ],
      milestones: ['Location secured', 'Permits approved', 'Staff hired', 'Doors open'],
      completion: 8,
    },
    verdict: {
      decision: 'GO',
      confidence: 89,
      summary:
        'This market shows strong demand, manageable competition, premium pricing potential, and favorable launch conditions for a differentiated local concept.',
    },
  }
}

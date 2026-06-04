import type { BusinessReport } from '@/types/report'
import type { Intake } from '@/types/intake'
import { saveIntake, saveReport } from '@/lib/storage'

/** Full demo analysis for hackathon / "View Sample Report" */
export const SAMPLE_INTAKE: Intake = {
  businessName: 'Harvest & Hearth Café',
  businessType: 'Specialty Coffee Shop',
  businessDescription:
    'Neighborhood specialty café with transparent sourcing, quiet cowork zones, and a subscription morning ritual for remote professionals.',
  city: 'Austin',
  state: 'TX',
  radius: 5,
  audience: 'Remote professionals and design-conscious locals',
  ageRange: '28–45',
  incomeRange: '$75k–$150k',
  startupBudget: '$220,000',
  teamSize: '4–6',
  timeline: '4 months',
}

export const SAMPLE_REPORT: BusinessReport = {
  generatedAt: '2026-06-04T12:00:00.000Z',
  businessName: 'Harvest & Hearth Café',
  center: { lat: 30.2672, lng: -97.7431 },
  places: [
    { placeId: 's1', name: 'Merit Coffee', lat: 30.27, lng: -97.74, rating: 4.6, reviewCount: 842, priceLevel: 2, address: '1101 S Lamar Blvd' },
    { placeId: 's2', name: 'Houndstooth Coffee', lat: 30.265, lng: -97.745, rating: 4.5, reviewCount: 1203, priceLevel: 2, address: '401 Congress Ave' },
    { placeId: 's3', name: 'Fleet Coffee', lat: 30.262, lng: -97.738, rating: 4.4, reviewCount: 567, priceLevel: 2, address: '2427 Webberville Rd' },
    { placeId: 's4', name: 'Mozarts Coffee', lat: 30.268, lng: -97.75, rating: 4.3, reviewCount: 2104, priceLevel: 3, address: '3825 Lake Austin Blvd' },
    { placeId: 's5', name: 'Figure 8 Coffee', lat: 30.271, lng: -97.735, rating: 4.2, reviewCount: 389, priceLevel: 2, address: '1111 Chicon St' },
    { placeId: 's6', name: 'Summer Moon', lat: 30.259, lng: -97.742, rating: 4.5, reviewCount: 1567, priceLevel: 2, address: '3115 S 1st St' },
  ],
  scores: {
    marketOpportunity: 84,
    demand: 81,
    competition: 52,
    risk: 34,
    pricingPotential: 78,
    financialFeasibility: 73,
    brandDifferentiation: 76,
    launchReadiness: 71,
  },
  marketValidation: {
    shouldEnter: true,
    saturation: 'Moderate — 6 specialty players in 5 mi; whitespace in calm workspace positioning',
    insights: [
      'East Austin corridor shows 18% YoY growth in specialty coffee search interest',
      'Weekday 7–10am foot traffic index 22% above city median for your trade area',
      'Only 1 of 6 competitors advertises dedicated quiet work zones',
    ],
    gaps: ['Subscription loyalty underdeveloped', 'Weak evening programming', 'Limited dairy-free pastry pairing'],
    demandSignals: ['Remote-work population up 31% since 2022', 'High Yelp intent for “quiet café” + “single origin”'],
    riskFactors: ['Merit & Summer Moon have strong brand moats', 'Commercial rent up 8% YoY on S Lamar corridor'],
    avgRating: 4.4,
    reviewVolume: 6672,
    competitorsNearby: 6,
  },
  customerGap: {
    complaints: ['Crowded and loud after 9am', 'Inconsistent Wi-Fi', 'Parking stress on weekends'],
    desires: ['Transparent bean sourcing', 'All-day quiet zones', 'Faster mobile order pickup'],
    unmetNeeds: ['Founding member coffee subscription', 'Evening cupping events', 'Gluten-free pastry program'],
    sentiments: [
      { label: 'Positive', value: 54 },
      { label: 'Neutral', value: 26 },
      { label: 'Negative', value: 20 },
    ],
    topFrustrations: ['Noise during work hours', 'Long peak-hour waits', 'Limited seating'],
    topOpportunities: ['Morning subscription ritual', 'Design-led interior', 'Local roaster residency'],
    opportunityScore: 82,
    unownedMarketSpace:
      'A calm, design-forward third-space café for Austin remote professionals — premium morning ritual without the chaos of incumbent flagship locations.',
  },
  competitive: {
    competitorRows: [
      { business: 'Merit Coffee', rating: 4.6, reviewCount: 842, priceTier: '$$', strength: 'Brand recognition', weakness: 'Peak-hour crowding' },
      { business: 'Houndstooth Coffee', rating: 4.5, reviewCount: 1203, priceTier: '$$', strength: 'Consistent quality', weakness: 'Limited seating' },
      { business: 'Summer Moon', rating: 4.5, reviewCount: 1567, priceTier: '$$', strength: 'Signature product', weakness: 'Generic ambiance' },
      { business: 'Mozarts Coffee', rating: 4.3, reviewCount: 2104, priceTier: '$$$', strength: 'Experience venue', weakness: 'Not work-friendly' },
      { business: 'Fleet Coffee', rating: 4.4, reviewCount: 567, priceTier: '$$', strength: 'Local loyalty', weakness: 'Weak digital' },
      { business: 'Figure 8 Coffee', rating: 4.2, reviewCount: 389, priceTier: '$$', strength: 'Neighborhood feel', weakness: 'Small footprint' },
    ],
    positioningMatrix: [
      { name: 'Merit', x: 72, y: 68 },
      { name: 'Houndstooth', x: 65, y: 70 },
      { name: 'Summer Moon', x: 58, y: 55 },
      { name: 'Harvest & Hearth', x: 78, y: 82 },
      { name: 'Figure 8', x: 45, y: 48 },
    ],
    advantage:
      'Harvest & Hearth wins on calm workspace experience, sourcing transparency, and subscription-led morning loyalty — gaps incumbents do not fully serve.',
    swot: {
      strengths: ['Clear differentiated positioning', 'Strong target demographic fit', 'Subscription revenue model'],
      weaknesses: ['New brand', '$220k capital requirement', 'Barista hiring competition'],
      opportunities: ['Underserved quiet-work positioning', 'Corporate catering', 'Local roaster partnerships'],
      threats: ['Well-funded incumbents', 'Lease escalation', 'Labor cost pressure'],
    },
    recommendations: [
      'Open within 0.5 mi of high remote-worker density; prioritize acoustics in build-out',
      'Launch founding-member subscription before doors open (target 150 members)',
      'Partner with one Austin micro-roaster for 90-day residency program',
    ],
  },
  pricing: {
    budget: { label: 'Budget', price: '$4.25–$5.50', description: 'Drip + batch brew; competes with chain adjacency' },
    market: { label: 'Market Average', price: '$5.75–$7.95', description: 'Align with Merit / Houndstooth specialty latte norms' },
    premium: { label: 'Premium', price: '$8.50–$12.00', description: 'Single-origin pours, signature seasonal lattes' },
    distribution: [
      { range: '$4-6', count: 1 },
      { range: '$6-8', count: 3 },
      { range: '$8-10', count: 4 },
      { range: '$10+', count: 2 },
    ],
    confidence: 86,
    strategy:
      'Anchor menu at market tier; drive ARPU via $59/mo subscription, premium pours, and corporate morning trays.',
    memberships: ['Hearth Pass $59/mo (daily drink + 10% food)', 'Founding 20% off first 3 months'],
    packages: ['Remote Work Day Pass $18', 'Team Morning Tray (10 drinks) $65'],
  },
  setup: {
    formation: [
      { label: 'Form Texas LLC', done: false },
      { label: 'Obtain EIN', done: false },
      { label: 'Open business bank account', done: false },
    ],
    permits: [
      { label: 'City of Austin business license', done: false },
      { label: 'Texas food establishment permit', done: false },
      { label: 'Health inspection', done: false },
    ],
    insurance: [
      { label: 'General liability ($2M)', done: false },
      { label: 'Workers compensation', done: false },
    ],
    software: [
      { label: 'QuickBooks Online', done: false },
      { label: 'Homebase scheduling', done: false },
      { label: 'Toast inventory', done: false },
    ],
    pos: ['Toast', 'Square for Restaurants', 'Clover'],
    completionPercent: 15,
  },
  financial: {
    startupCost: '$198,000 – $235,000',
    monthlyExpenses: '$29,800',
    revenueForecast: '$44,500/mo by month 6',
    breakEven: 'Month 15',
    cashFlowSeries: [
      { month: 'M1', revenue: 9200, expenses: 33500 },
      { month: 'M2', revenue: 15800, expenses: 31200 },
      { month: 'M3', revenue: 24100, expenses: 30100 },
      { month: 'M4', revenue: 30200, expenses: 29500 },
      { month: 'M5', revenue: 36800, expenses: 29000 },
      { month: 'M6', revenue: 44500, expenses: 28500 },
    ],
    expenseBreakdown: [
      { name: 'Rent', value: 34 },
      { name: 'Labor', value: 33 },
      { name: 'COGS', value: 19 },
      { name: 'Marketing', value: 9 },
      { name: 'Other', value: 5 },
    ],
    healthScore: 73,
    insights: [
      'Hold 6 months operating reserve ($178k) at launch',
      'Target 67% beverage gross margin; pastries at 58%',
      'Break-even at ~195 transactions/day at $6.85 AOV',
    ],
  },
  brand: {
    positioningStatement:
      'Harvest & Hearth is East Austin’s calm specialty café for remote professionals who want exceptional coffee, transparent sourcing, and space to think.',
    uvp: 'Quiet third-space ritual, local roaster transparency, subscription morning loyalty.',
    archetype: 'Caregiver + Creator',
    pillars: ['Calm', 'Craft', 'Transparency', 'Community'],
    audience: 'Remote professionals and design-conscious locals aged 28–45, household income $75k–$150k.',
    errc: {
      eliminate: ['Chaotic peak-hour vibes', 'Opaque sourcing'],
      reduce: ['Noise', 'Menu complexity'],
      raise: ['Acoustic design', 'Bean story visibility'],
      create: ['Quiet zone', 'Roaster residency', 'Hearth Pass subscription'],
    },
    voice: ['Warm', 'Grounded', 'Knowledgeable', 'Unhurried'],
    taglines: ['Work calm. Sip better.', 'Your morning, rooted.', 'Coffee with room to breathe.'],
  },
  launchRoadmap: {
    weeks: [
      {
        week: 1,
        title: 'Validation',
        tasks: [
          { id: '1', label: '20 customer discovery interviews', done: true },
          { id: '2', label: 'Price sensitivity test ($5.75 vs $6.95 latte)', done: true },
          { id: '3', label: 'LOI on 1,200 sq ft South Lamar sublease', done: false },
        ],
      },
      {
        week: 2,
        title: 'Setup',
        tasks: [
          { id: '4', label: 'File LLC + EIN', done: false },
          { id: '5', label: 'Submit health permit', done: false },
          { id: '6', label: 'Select Toast POS + vendors', done: false },
        ],
      },
      {
        week: 3,
        title: 'Marketing',
        tasks: [
          { id: '7', label: 'Founding member waitlist (goal 150)', done: false },
          { id: '8', label: 'Local influencer soft launch', done: false },
          { id: '9', label: 'Press: Austin Business Journal', done: false },
        ],
      },
      {
        week: 4,
        title: 'Launch',
        tasks: [
          { id: '10', label: 'Neighbor soft opening', done: false },
          { id: '11', label: 'Grand opening + cupping event', done: false },
          { id: '12', label: 'Post-launch review mining', done: false },
        ],
      },
    ],
    milestones: ['LOI signed', 'Permits approved', 'Hearth Pass 100 members', 'Doors open'],
    completion: 17,
  },
  verdict: {
    decision: 'GO',
    confidence: 89,
    summary:
      'Austin’s 5-mile trade area shows strong specialty demand, moderate saturation, and clear whitespace for a calm, subscription-led café. Financials are viable with disciplined rent and a founding-member pre-launch. Proceed with LOI and Hearth Pass campaign.',
  },
}

export function loadSampleAnalysis() {
  saveIntake(SAMPLE_INTAKE)
  saveReport(SAMPLE_REPORT)
}

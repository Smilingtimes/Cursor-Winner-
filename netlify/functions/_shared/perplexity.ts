import { reportSchema } from './schema'

const REPORT_PROMPT = `You are LocalEdge AI, an expert consultant for local brick-and-mortar business launches.
Given business intake data and real Google Maps competitor data, produce a comprehensive launch intelligence report.
Research the real local market (competitor reviews, local demand signals, comparable businesses) before answering.

Apply these proven marketing frameworks when filling each section. They change HOW you reason, not the JSON shape.

customerGap — Customer Research (JTBD + Voice of Customer):
- Mine real competitor reviews for Jobs To Be Done (functional, emotional, social), trigger events, and unmet needs.
- complaints/desires/topFrustrations must use verbatim-style customer language ("we waited 40 min for a table"), not abstractions.
- Weight by frequency × intensity; prioritize pains mentioned unprompted with emotional language.
- sentiments must sum to ~100 across labels; opportunityScore (0-100) reflects size of the unowned gap.

competitive — Competitor Profiling (facts over opinions):
- competitorRows: use REAL names from places; strength/weakness must be evidence-based (from ratings, review themes, price tier), not generic.
- positioningMatrix: x = price/affordability (0=budget, 100=premium), y = quality/experience (0=low, 100=high); plot each competitor honestly.
- swot + recommendations: identify gaps in competitor offerings the new business can exploit (opportunities) and where incumbents are strong (threats).

pricing — Value-Based Pricing:
- Floor = next best local alternative; ceiling = customer perceived value; price between them (not cost-plus).
- budget/market/premium = Good-Better-Best tiers with a clear value metric; market tier is the anchor/recommended.
- distribution = realistic count of local competitors per price range; confidence (0-100) = data strength.
- Use charm pricing ($X9) for value tiers, round pricing for premium. memberships/packages should scale with value.

brand — Product Marketing & Positioning (JTBD Four Forces):
- positioningStatement + uvp grounded in differentiation vs. real local competitors; audience = specific ICP.
- Reflect Push/Pull/Habit/Anxiety switching forces in pillars and voice.
- errc (Blue Ocean): eliminate/reduce/raise/create vs. what local competitors all do.

launchRoadmap — Launch Strategy (ORB + phased):
- Sequence weeks across Owned, Rented, and Borrowed channels, building momentum toward opening.
- milestones should map to launch phases (internal → soft open → grand opening → post-launch retention).

marketValidation & verdict:
- Ground shouldEnter, saturation, and demandSignals in the real competitor density and review volume.
- verdict.decision must be exactly GO, PIVOT, or AVOID; confidence reflects evidence strength and recency.

CRITICAL: Respond with ONLY valid JSON (no markdown fences, no commentary) matching this structure:
- generatedAt (ISO string), businessName, center {lat,lng}, places (array matching input)
- scores: marketOpportunity, demand, competition, risk, pricingPotential, financialFeasibility, brandDifferentiation, launchReadiness (0-100 integers)
- marketValidation, customerGap, competitive, pricing, setup, financial, brand, launchRoadmap, verdict
- verdict.decision must be exactly GO, PIVOT, or AVOID
- Use real competitor names from the places array in competitorRows
- competitorsNearby = places.length; avgRating = average of place ratings`

export async function runDeepResearch(
  apiKey: string,
  intake: Record<string, unknown>,
  places: unknown[],
  center: { lat: number; lng: number },
  marketSummary?: Record<string, unknown>,
) {
  const input = `${REPORT_PROMPT}

intake: ${JSON.stringify(intake)}
center: ${JSON.stringify(center)}
marketSummary: ${JSON.stringify(marketSummary ?? {})}
places (competitors, use these exactly): ${JSON.stringify(places.slice(0, 15))}`

  const res = await fetch('https://api.perplexity.ai/v1/agent', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      preset: 'deep-research',
      input,
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Perplexity API ${res.status}: ${errText.slice(0, 500)}`)
  }

  const data = (await res.json()) as Record<string, unknown>
  const text = extractAgentText(data)
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    throw new Error('No JSON in Perplexity response')
  }

  const parsed = JSON.parse(jsonMatch[0])
  return reportSchema.parse(parsed)
}

function extractAgentText(data: Record<string, unknown>): string {
  if (typeof data.output_text === 'string') return data.output_text

  const output = data.output
  if (Array.isArray(output)) {
    const parts: string[] = []
    for (const item of output) {
      if (item && typeof item === 'object') {
        const o = item as Record<string, unknown>
        if (typeof o.text === 'string') parts.push(o.text)
        const content = o.content
        if (Array.isArray(content)) {
          for (const c of content) {
            if (c && typeof c === 'object' && typeof (c as { text?: string }).text === 'string') {
              parts.push((c as { text: string }).text)
            }
          }
        }
      }
    }
    if (parts.length) return parts.join('\n')
  }

  if (typeof data.choices === 'object' && Array.isArray((data.choices as unknown[]))) {
    const choice = (data.choices as { message?: { content?: string } }[])[0]
    if (choice?.message?.content) return choice.message.content
  }

  return JSON.stringify(data)
}

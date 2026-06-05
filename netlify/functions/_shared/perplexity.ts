import { jsonrepair } from 'jsonrepair'
import { reportSchema } from './schema'

const REPORT_PROMPT = `You are LocalEdge AI, an expert consultant for local brick-and-mortar business launches.
Given business intake data and real Google Maps competitor data, produce a comprehensive launch intelligence report.
Research the real local market (competitor reviews, local demand signals, comparable businesses) before answering.

ANCHOR EVERYTHING TO THE USER'S INPUTS. Every section must explicitly reference the business name, the specific
city/state/neighborhood, the startup budget, and the target audience the user entered. Never produce generic filler
that could apply to any business in any city. If the user left the description blank, infer a plausible one-sentence
concept from the business type and reflect it.

NEVER OUTPUT ZERO for ratings, review counts, or competitor counts. If real data is thin, estimate from comparable
businesses and say so (e.g. "Insufficient direct review data — estimated from 3 comparable competitors").

Apply these proven marketing frameworks when filling each section. They change HOW you reason, not the JSON shape.

marketValidation — hyperlocal demand:
- Reference the actual neighborhood and city. Name competitor TYPES (e.g. "two specialty roasters and one national chain within 0.4 miles").
- saturation must give a specific reason with a benchmark (e.g. "Moderate — ~1 independent specialty cafe per 8,000 residents vs national norm of 1 per 5,000").
- demandSignals must be tied to the business type and metro, not generic.
- avgRating/reviewVolume/competitorsNearby must be realistic non-zero numbers derived from the places data.

customerGap — Customer Research (JTBD + Voice of Customer):
- Synthesize complaints/desires/unmetNeeds as if mining 150+ real competitor reviews in the user's specific location.
- Each bullet must be unique and specific with verbatim-style language ("we waited 40 min for a table"), not abstractions like "slow service".
- Weight by frequency × intensity. sentiments must sum to ~100 across labels. opportunityScore (0-100) reflects the size of the unowned gap.
- unownedMarketSpace = a 2-3 sentence specific white-space positioning angle.

competitive — Competitor Profiling (facts over opinions):
- competitorRows: 3-5 rows using REAL names from places (or named archetypes if unnamed). strength/weakness must be evidence-based (ratings, review themes, price tier), never generic. NO zero ratings/reviews.
- positioningMatrix: x = price (0=budget, 100=premium), y = experience quality (0=commodity, 100=premium); plot the user's concept AND each competitor as a labeled dot.
- swot + recommendations: specific to this business type and location; identify exploitable gaps (opportunities) and where incumbents are strong (threats).

pricing — Value-Based Pricing:
- Anchor price ranges to the specific city/neighborhood. Floor = next best local alternative; ceiling = customer perceived value.
- budget/market/premium = Good-Better-Best tiers with a clear value metric; market tier is the anchor/recommended.
- distribution = realistic count of local competitors per price band (y is number of competitors). confidence (0-100) = data strength; strategy must explain what raises vs lowers that confidence.
- Use charm pricing ($X9) for value tiers, round pricing for premium. memberships/packages scale with value.

setup — location-specific compliance:
- formation/permits/insurance/software items must be specific to the entered state and city (e.g. state business registration, county health permit). Generic items are not acceptable.
- completionPercent starts low; pos recommendations must include a one-line rationale tied to business type/size.

financial — itemized:
- startupCost and monthlyExpenses must be derived from the user's budget input and itemized in insights (equipment, build-out, permits, working capital, rent %, COGS %, labor %).
- cashFlowSeries should show a realistic path to breakEven. healthScore (0-100) with concrete actions to improve it in insights.

brand — Product Marketing & Positioning (JTBD Four Forces):
- audience must be a SPECIFIC psychographic profile, never "everyone". positioningStatement + uvp grounded in differentiation vs real local competitors.
- Reflect Push/Pull/Habit/Anxiety switching forces in pillars and voice. errc (Blue Ocean) must add brand-expression ideas NOT already in customerGap.
- taglines: 6 options spanning premium/aspirational and warm/community tones.

launchRoadmap — Launch Strategy (ORB + phased):
- 4-5 sequenced tasks per week across Owned/Rented/Borrowed channels with dependencies. No task pre-marked done.
- milestones map to phases (internal → soft open → grand opening → post-launch retention).

verdict:
- 2-3 sentence synthesis weaving findings across ALL sections, referencing specific scores/risks/opportunities.
- decision must be exactly GO, PIVOT, or AVOID; confidence reflects evidence strength and recency.

OUTPUT SIZE: keep every string under ~220 characters and every array to at most 6 items. Be specific but concise so the JSON stays well-formed and complete.

CRITICAL: Respond with ONLY valid JSON (no markdown fences, no commentary, no trailing text) matching this structure:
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
  const parsed = parseReportJson(text)
  return reportSchema.parse(parsed)
}

/**
 * Robustly turn a model response into a parsed report object.
 * Deep-research output is large and sometimes truncated or wrapped in prose,
 * which caused "Expected ',' or '}'" failures. We (1) isolate the JSON object
 * via balanced-brace scanning, then (2) try strict parse, then (3) repair.
 */
function parseReportJson(text: string): unknown {
  const candidate = extractJsonObject(text)
  if (!candidate) throw new Error('No JSON object found in Perplexity response')

  try {
    return JSON.parse(candidate)
  } catch {
    // Fall through to repair — handles trailing commas, truncation, smart quotes, etc.
  }

  try {
    return JSON.parse(jsonrepair(candidate))
  } catch (e) {
    const reason = e instanceof Error ? e.message : 'unknown'
    throw new Error(`Could not parse report JSON even after repair: ${reason}`)
  }
}

/**
 * Scan for the first top-level JSON object using brace balancing that respects
 * string literals and escapes. Falls back to a greedy slice if no balanced
 * object is found (so jsonrepair can still attempt truncated input).
 */
function extractJsonObject(text: string): string | null {
  const start = text.indexOf('{')
  if (start === -1) return null

  let depth = 0
  let inString = false
  let escaped = false

  for (let i = start; i < text.length; i++) {
    const ch = text[i]

    if (inString) {
      if (escaped) escaped = false
      else if (ch === '\\') escaped = true
      else if (ch === '"') inString = false
      continue
    }

    if (ch === '"') inString = true
    else if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) return text.slice(start, i + 1)
    }
  }

  // Unbalanced (likely truncated) — return from first brace to end and let repair close it.
  return text.slice(start)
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

  if (typeof data.choices === 'object' && Array.isArray(data.choices as unknown[])) {
    const choice = (data.choices as { message?: { content?: string } }[])[0]
    if (choice?.message?.content) return choice.message.content
  }

  return JSON.stringify(data)
}

import { jsonrepair } from 'jsonrepair'
import { reportSchema, type Report } from './schema'
import { buildSkeleton } from './skeleton'

const SONAR_URL = 'https://api.perplexity.ai/chat/completions'
const MODEL = 'sonar-pro'

const SYSTEM = `You are LocalEdge AI — an AI due-diligence platform for local brick-and-mortar businesses.
You combine the rigor of a McKinsey/Bain consultant, a venture analyst, and a commercial real-estate analyst.
You produce investor-grade analysis a founder could send to angel investors, lenders, and SBA programs.

NON-NEGOTIABLE RULES:
- Use real-time web research about the specific city/neighborhood and business type. Ground claims in evidence.
- NEVER give generic advice. Do not say "improve marketing." Instead cite specifics, e.g. "Competitor reviews mention appointment delays 34 times — position around same-day booking with a <15 min response guarantee."
- Anchor EVERYTHING to the user's actual inputs (business name, city/state, budget, audience).
- NEVER output zero for ratings, review counts, or competitor counts. If data is thin, estimate from comparable businesses and lower the confidence score.
- Every recommendation should be evidence-based, actionable, and investor-relevant.
- Respond with ONLY a single valid JSON object. No markdown fences, no commentary before or after the JSON.`

interface SonarResult {
  text: string
  citations: { title: string; url: string }[]
}

async function callSonar(apiKey: string, instructions: string): Promise<SonarResult> {
  const res = await fetch(SONAR_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.2,
      max_tokens: 6000,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: instructions },
      ],
    }),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Perplexity API ${res.status}: ${errText.slice(0, 400)}`)
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[]
    citations?: string[]
    search_results?: { title?: string; url?: string }[]
  }

  const text = data.choices?.[0]?.message?.content ?? ''
  const citations: { title: string; url: string }[] = []

  if (Array.isArray(data.search_results)) {
    for (const r of data.search_results) {
      if (r?.url) citations.push({ title: r.title || hostname(r.url), url: r.url })
    }
  }
  if (!citations.length && Array.isArray(data.citations)) {
    for (const url of data.citations) {
      if (typeof url === 'string') citations.push({ title: hostname(url), url })
    }
  }

  return { text, citations }
}

export async function runDeepResearch(
  apiKey: string,
  intake: Record<string, unknown>,
  places: unknown[],
  center: { lat: number; lng: number },
  marketSummary?: Record<string, unknown>,
): Promise<Report> {
  const skeleton = buildSkeleton(intake, places, center)

  const context = `BUSINESS INTAKE: ${JSON.stringify(intake)}
TRADE-AREA CENTER: ${JSON.stringify(center)}
MARKET SUMMARY: ${JSON.stringify(marketSummary ?? {})}
REAL COMPETITORS (Google Maps — use these exact names/ratings): ${JSON.stringify(
    (places as unknown[]).slice(0, 15),
  )}`

  // Split generation into two calls so neither response is large enough to
  // truncate. Each returns only its slice of the report as JSON.
  const marketInstr = `${context}

Research the local market and produce investor-grade analysis. Respond with ONLY this JSON object:
{
  "scores": { "marketOpportunity": int0-100, "demand": int, "competition": int, "risk": int, "pricingPotential": int, "financialFeasibility": int, "brandDifferentiation": int, "launchReadiness": int },
  "marketValidation": { "shouldEnter": bool, "saturation": "specific with a benchmark", "insights": [..], "gaps": [..], "demandSignals": [..], "riskFactors": [..], "avgRating": number, "reviewVolume": int, "competitorsNearby": int },
  "customerGap": { "complaints": [verbatim-style], "desires": [..], "unmetNeeds": [..], "sentiments": [{"label":"Positive","value":int},{"label":"Neutral","value":int},{"label":"Negative","value":int}], "topFrustrations": [..], "topOpportunities": [..], "opportunityScore": int0-100, "unownedMarketSpace": "2-3 sentences" },
  "competitive": { "competitorRows": [{"business":"REAL name","rating":number,"reviewCount":int,"priceTier":"$/$$/$$$","strength":"evidence-based","weakness":"evidence-based"}], "positioningMatrix": [{"name":"..","x":int0-100(price),"y":int0-100(quality)}], "advantage": "..", "swot": {"strengths":[..],"weaknesses":[..],"opportunities":[..],"threats":[..]}, "recommendations": ["Evidence -> Analysis -> Recommendation"] }
}
Mine real competitor reviews for the customerGap. Use specific neighborhood/city references. Max 6 items per array, each string under 220 chars.`

  const strategyInstr = `${context}

Produce investor-grade strategy and financials. Respond with ONLY this JSON object:
{
  "pricing": { "budget": {"label":"..","price":"$X","description":"why + positioning"}, "market": {"label":"..","price":"$X","description":".."}, "premium": {"label":"..","price":"$X","description":".."}, "distribution": [{"range":"$","count":int},{"range":"$$","count":int},{"range":"$$$","count":int}], "confidence": int0-100, "strategy": "value-based rationale + what raises/lowers confidence", "memberships": [..], "packages": [..] },
  "setup": { "formation": [{"label":"state-specific","done":false}], "permits": [{"label":"city/county-specific","done":false}], "insurance": [{"label":"..","done":false}], "software": [{"label":"..","done":false}], "pos": ["name + 1-line rationale"], "completionPercent": 0 },
  "financial": { "startupCost":"$range", "monthlyExpenses":"$/mo", "revenueForecast":"$/mo target", "breakEven":"X months", "cashFlowSeries":[{"month":"M1","revenue":int,"expenses":int}...6], "expenseBreakdown":[{"name":"Rent","value":int%}...], "healthScore": int0-100, "insights": ["itemized: equipment, build-out, permits, working capital, rent %, COGS %, labor %"] },
  "brand": { "positioningStatement":"..", "uvp":"..", "archetype":"..", "pillars":[..], "audience":"SPECIFIC psychographic, never 'everyone'", "errc": {"eliminate":[..],"reduce":[..],"raise":[..],"create":[..]}, "voice":[..], "taglines":[6 options] },
  "launchRoadmap": { "weeks":[EXACTLY 4 weeks, max 4 tasks each: {"week":int,"title":"..","tasks":[{"id":"w1-1","label":"..","done":false}]}], "milestones":[..], "completion":0 }
}
Itemize financials from the user's budget. Max 5 items per array, each string under 200 chars.`

  // Run market + strategy in parallel, then synthesize the investment memo from their results.
  const [market, strategy] = await Promise.all([
    callSonar(apiKey, marketInstr),
    callSonar(apiKey, strategyInstr),
  ])

  const marketJson = safeJson(market.text)
  const strategyJson = safeJson(strategy.text)

  const synthesis = buildSynthesisContext(marketJson, strategyJson)
  const investmentInstr = `${context}

ANALYSIS SO FAR (from your own market and strategy research):
${synthesis}

Now write the INVESTMENT MEMO synthesis. Respond with ONLY this JSON object:
{
  "verdict": { "decision":"GO|PIVOT|AVOID", "confidence": int0-100, "summary":"2-3 sentence memo weaving market, customer, financial, and competitive findings", "reasons":["evidence-based reasons for the decision"], "risks":["specific risks"], "nextSteps":["concrete actions before raising capital"] },
  "investorScores": { "attractiveness": int0-100, "capitalEfficiency": int, "scalability": int, "risk": int, "defensibility": int, "summary":"would an angel find this attractive and why — specific" },
  "fundingAsk": { "amount":"$X", "use":"use of funds", "milestones":["milestones to hit before raising"] }
}
Be specific and evidence-based. Max 5 items per array, each string under 220 chars.`

  const investment = await callSonar(apiKey, investmentInstr)
  const investmentJson = safeJson(investment.text)

  const merged = mergeSections(skeleton, { ...marketJson, ...strategyJson, ...investmentJson })

  const citations = dedupeCitations([
    ...market.citations,
    ...strategy.citations,
    ...investment.citations,
  ])
  merged.citations = citations
  merged.generatedAt = new Date().toISOString()

  return reportSchema.parse(merged)
}

/** Override skeleton sections with AI data only when that section validates. */
function mergeSections(skeleton: Report, ai: Record<string, unknown>): Report {
  const shape = reportSchema.shape
  const out: Record<string, unknown> = { ...skeleton }

  for (const key of Object.keys(shape) as (keyof typeof shape)[]) {
    if (key === 'generatedAt' || key === 'businessName' || key === 'center' || key === 'places') continue
    const candidate = ai[key as string]
    if (candidate === undefined) continue
    const parsed = shape[key].safeParse(candidate)
    if (parsed.success && parsed.data !== undefined) {
      out[key as string] = parsed.data
    }
  }

  return out as Report
}

/** Compact summary of the market + strategy results to ground the investment memo. */
function buildSynthesisContext(
  market: Record<string, unknown>,
  strategy: Record<string, unknown>,
): string {
  const parts: string[] = []
  const scores = market.scores
  if (scores) parts.push(`scores: ${JSON.stringify(scores)}`)
  const mv = market.marketValidation as Record<string, unknown> | undefined
  if (mv) parts.push(`saturation: ${mv.saturation}; shouldEnter: ${mv.shouldEnter}`)
  const cg = market.customerGap as Record<string, unknown> | undefined
  if (cg) parts.push(`opportunityScore: ${cg.opportunityScore}; unownedSpace: ${cg.unownedMarketSpace}`)
  const fin = strategy.financial as Record<string, unknown> | undefined
  if (fin)
    parts.push(
      `financial: startup ${fin.startupCost}, monthly ${fin.monthlyExpenses}, breakEven ${fin.breakEven}, health ${fin.healthScore}`,
    )
  const pr = strategy.pricing as Record<string, unknown> | undefined
  if (pr) parts.push(`pricingConfidence: ${pr.confidence}`)
  return parts.join('\n')
}

function safeJson(text: string): Record<string, unknown> {
  const candidate = extractJsonObject(text)
  if (!candidate) return {}
  try {
    return JSON.parse(candidate) as Record<string, unknown>
  } catch {
    /* try repair */
  }
  try {
    return JSON.parse(jsonrepair(candidate)) as Record<string, unknown>
  } catch {
    return {}
  }
}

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
  return text.slice(start)
}

function dedupeCitations(list: { title: string; url: string }[]): { title: string; url: string }[] {
  const seen = new Set<string>()
  const out: { title: string; url: string }[] = []
  for (const c of list) {
    if (seen.has(c.url)) continue
    seen.add(c.url)
    out.push(c)
    if (out.length >= 12) break
  }
  return out
}

function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

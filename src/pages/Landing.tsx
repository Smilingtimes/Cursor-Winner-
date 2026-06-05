import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'

const STEPS = [
  {
    icon: 'edit_note',
    title: 'Describe your business',
    desc: 'Tell us the concept, location, budget, and target customer. Takes about 60 seconds.',
  },
  {
    icon: 'travel_explore',
    title: 'AI researches your market',
    desc: 'We pull live competitor data from Google Maps and run deep web research with Perplexity Sonar.',
  },
  {
    icon: 'verified',
    title: 'Get an investor-grade memo',
    desc: 'A GO / PIVOT / AVOID verdict with financials, pricing, risks, and cited evidence — ready to share.',
  },
]

const FEATURES = [
  {
    icon: 'radar',
    color: '#3B82F6',
    title: 'Market Opportunity',
    desc: 'Demand signals, saturation, and an opportunity score for your exact trade area.',
  },
  {
    icon: 'reviews',
    color: '#6E56CF',
    title: 'Customer Gap Analysis',
    desc: 'We mine real competitor reviews for unmet needs, frustrations, and white space.',
  },
  {
    icon: 'leaderboard',
    color: '#10B981',
    title: 'Competitive Intelligence',
    desc: 'Named competitors, ratings, price tiers, positioning matrix, and SWOT.',
  },
  {
    icon: 'payments',
    color: '#F59E0B',
    title: 'Pricing Strategy',
    desc: 'Value-based budget / market / premium tiers anchored to your local market.',
  },
  {
    icon: 'account_balance',
    color: '#3B82F6',
    title: 'Financial Feasibility',
    desc: 'Itemized startup costs, monthly burn, break-even, and cash-flow projection.',
  },
  {
    icon: 'trending_up',
    color: '#6E56CF',
    title: 'Investor Scorecard',
    desc: 'Attractiveness, capital efficiency, scalability, risk, and a funding ask.',
  },
]

export function Landing() {
  return (
    <div className="bg-[#FBFCFE] text-[#0F2147]">
      <nav className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <Logo width={150} height={40} />
          <div className="hidden items-center gap-8 md:flex">
            <a href="#how" className="text-sm font-medium text-[#0F2147]/60 transition-colors hover:text-[#0F2147]">
              How it works
            </a>
            <a href="#features" className="text-sm font-medium text-[#0F2147]/60 transition-colors hover:text-[#0F2147]">
              Features
            </a>
            <Link to="/sample" className="text-sm font-medium text-[#0F2147]/60 transition-colors hover:text-[#0F2147]">
              Sample report
            </Link>
          </div>
          <Link
            to="/intake"
            className="rounded-full bg-[#0F2147] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#16305f]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[700px] w-[700px] translate-x-1/3 -translate-y-1/4 rounded-full bg-[#2563EB]/10 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] -translate-x-1/4 translate-y-1/3 rounded-full bg-[#6E56CF]/10 blur-[120px]" />

          <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/5 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
                <Icon name="auto_awesome" size={14} filled />
                AI Due Diligence for Local Business
              </span>
              <h1 className="text-[44px] font-bold leading-[1.05] tracking-tight md:text-[60px]">
                Know if it works
                <br />
                <span className="bg-gradient-to-r from-[#2563EB] to-[#5B6CFF] bg-clip-text text-transparent">
                  before you open.
                </span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[#0F2147]/65">
                LocalEdge AI analyzes your local market and returns an investor-grade launch memo —
                market opportunity, competitors, pricing, financials, and a GO / PIVOT / AVOID verdict
                backed by cited evidence.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  to="/intake"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2147] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0F2147]/15 transition-all hover:bg-[#16305f]"
                >
                  Analyze my business idea
                  <Icon name="arrow_forward" size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/sample"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-7 py-3.5 text-sm font-semibold text-[#0F2147] shadow-sm transition-all hover:bg-[#F4F6FB]"
                >
                  <Icon name="visibility" size={18} />
                  View sample report
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-sm text-[#0F2147]/55">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="bolt" size={16} className="text-[#F59E0B]" filled /> Live web research
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="map" size={16} className="text-[#10B981]" filled /> Real Google Maps data
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="verified" size={16} className="text-[#2563EB]" filled /> Cited sources
                </span>
              </div>
            </motion.div>

            {/* Real product preview — investment verdict */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative"
            >
              <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-2xl shadow-[#0F2147]/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2147]/45">
                      Investment Verdict
                    </p>
                    <p className="text-sm font-semibold text-[#0F2147]">Harvest &amp; Hearth Café · Austin, TX</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#6E56CF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#6E56CF]">
                    <Icon name="auto_awesome" size={12} filled /> AI
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#10B981]/8 p-5 ring-1 ring-[#10B981]/20">
                  <span className="text-5xl font-black tracking-tight text-[#047857]">GO</span>
                  <div>
                    <p className="text-2xl font-bold text-[#047857]">86%</p>
                    <p className="text-xs font-medium text-[#047857]/70">confidence</p>
                  </div>
                  <div className="ml-auto text-right text-xs text-[#0F2147]/55">
                    <p className="font-semibold text-[#0F2147]">Under-supplied market</p>
                    <p>1 major competitor · 5 mi</p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    { label: 'Attractiveness', value: 88, color: '#10B981' },
                    { label: 'Capital Efficiency', value: 80, color: '#2563EB' },
                    { label: 'Scalability', value: 72, color: '#6E56CF' },
                    { label: 'Defensibility', value: 76, color: '#F59E0B' },
                  ].map((b) => (
                    <div key={b.label}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="font-medium text-[#0F2147]/60">{b.label}</span>
                        <span className="font-bold tabular-nums">{b.value}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#0F2147]/8">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: b.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${b.value}%` }}
                          transition={{ duration: 0.8, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0F2147]/60">
                    <Icon name="link" size={14} /> 12 verified sources
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0F2147]/60">
                    <Icon name="payments" size={14} /> $200k funding ask
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">From idea to investor memo in minutes</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-[#0F2147]/60">
              No spreadsheets, no guesswork. Three steps to a defensible launch decision.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-black/5 bg-white p-7 shadow-sm">
                <span className="absolute right-6 top-6 text-5xl font-black text-[#0F2147]/5">{i + 1}</span>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                  <Icon name={s.icon} className="text-2xl" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#0F2147]/60">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything in one report</h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-[#0F2147]/60">
              The depth of a consulting engagement, generated on demand.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-black/5 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#0F2147]/8"
              >
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: `${f.color}1a`, color: f.color }}
                >
                  <Icon name={f.icon} className="text-2xl" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-[#0F2147]/60">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-[1200px] px-6 pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F2147] px-8 py-16 text-center">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2563EB]/30 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#6E56CF]/30 blur-[100px]" />
            <h2 className="relative text-3xl font-bold tracking-tight text-white md:text-4xl">
              Validate your next location with confidence
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-lg text-white/70">
              Run your first analysis free and see the full investor-grade report.
            </p>
            <div className="relative mt-8 flex justify-center">
              <Link
                to="/intake"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#0F2147] shadow-lg transition-all hover:bg-[#F4F6FB]"
              >
                Analyze my business idea
                <Icon name="arrow_forward" size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
          <Logo width={140} height={38} />
          <span className="text-xs text-[#0F2147]/50">© 2026 LocalEdge AI. Built for entrepreneurs.</span>
        </div>
      </footer>
    </div>
  )
}

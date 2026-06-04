import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

const FEATURES_BENTO = [
  {
    span: 2,
    icon: 'radar',
    iconBg: 'bg-primary/10 text-primary',
    title: 'Market Validation & Gap Analysis',
    desc: 'Instantly identify underserved neighborhoods and demographic gaps with AI-processed local data.',
    visual: 'bars',
  },
  {
    span: 1,
    icon: 'smart_toy',
    iconBg: 'bg-accent-purple/10 text-accent-purple',
    title: 'AI Verdict Engine',
    desc: 'Get a definitive Go/No-Go recommendation based on predictive modeling.',
    chip: '89% Success Prediction',
  },
  {
    span: 1,
    icon: 'payments',
    iconBg: 'bg-tertiary-container/10 text-tertiary',
    title: 'Pricing Intelligence',
    desc: 'Optimize margins before day one with competitor pricing analysis.',
    pricing: true,
  },
  {
    span: 2,
    icon: 'route',
    iconBg: 'bg-secondary/10 text-secondary',
    title: 'Launch Roadmaps',
    desc: 'From LLC setup to grand opening — a customized checklist for your industry and location.',
    checklist: true,
  },
]

export function Landing() {
  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-outline-variant/30 bg-surface/80 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Icon name="insights" className="text-2xl text-primary" filled />
            <span className="text-lg font-bold tracking-tight text-primary">LocalEdge AI</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-on-surface-variant hover:text-primary">
              Features
            </a>
          </div>
          <Link
            to="/intake"
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-on-primary shadow-sm transition-all hover:opacity-90"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main>
        <section className="relative mx-auto max-w-[1440px] overflow-hidden px-4 pb-20 pt-16 md:px-6">
          <div className="absolute right-0 top-0 -z-10 h-[800px] w-[800px] translate-x-1/3 -translate-y-1/4 rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute bottom-0 left-0 -z-10 h-[600px] w-[600px] -translate-x-1/4 translate-y-1/4 rounded-full bg-accent-purple/5 blur-[80px]" />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container-high px-3 py-1.5">
                <Icon name="auto_awesome" className="text-sm text-accent-purple" filled />
                <span className="text-xs font-semibold text-on-surface-variant">AI Verdict Engine 2.0</span>
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-on-surface md:text-5xl lg:text-[48px] lg:leading-[56px]">
                Know Before <br />
                You <span className="text-gradient">Open.</span>
              </h1>
              <p className="max-w-xl text-lg text-on-surface-variant">
                Validate demand, analyze competitors, optimize pricing, and launch your business with confidence.
              </p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <Link
                  to="/intake"
                  className="group flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-on-primary shadow-floating transition-all hover:opacity-90"
                >
                  Analyze My Business Idea
                  <Icon name="arrow_forward" className="text-sm transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/sample"
                  className="flex items-center justify-center gap-2 rounded-full border border-outline-variant/20 bg-surface-container px-8 py-3.5 text-sm font-semibold text-on-surface transition-all hover:bg-surface-container-high"
                >
                  <Icon name="visibility" className="text-sm" />
                  View Sample Report
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 border-t border-outline-variant/20 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-surface bg-surface-container-high text-xs font-semibold text-on-surface-variant"
                    >
                      {i === 3 ? '+2k' : ''}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-on-surface-variant">
                  Trusted by <span className="font-semibold text-on-surface">2,000+</span> founders
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative lg:col-span-6"
            >
              <div className="glass-panel relative aspect-square overflow-hidden rounded-2xl border border-[#f2f2f2] p-6 md:aspect-[4/3]">
                <div className="mt-6 flex h-full flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#f2f2f2] bg-surface p-4 shadow-card">
                      <div className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                        Opportunity Score
                      </div>
                      <div className="mt-2 flex items-end gap-2">
                        <span className="text-5xl font-bold leading-none text-primary">92</span>
                        <span className="mb-1 flex items-center text-sm text-tertiary">
                          <Icon name="arrow_upward" className="text-sm" /> 4%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-surface-container-high">
                        <div className="h-full w-[92%] rounded-full bg-primary" />
                      </div>
                    </div>
                    <div className="ai-gradient flex flex-col gap-2 rounded-xl border border-[#f2f2f2] bg-surface p-4 shadow-card">
                      <div className="flex items-center gap-1.5">
                        <Icon name="auto_awesome" className="text-sm text-accent-purple" filled />
                        <span className="text-xs font-semibold uppercase tracking-wider text-accent-purple">AI Verdict</span>
                      </div>
                      <p className="mt-1 text-xl font-semibold leading-tight">High Demand, Low Saturation.</p>
                      <p className="mt-auto text-xs text-on-surface-variant">Green light for launch.</p>
                    </div>
                  </div>
                  <div className="relative min-h-[140px] flex-1 overflow-hidden rounded-xl border border-[#f2f2f2] bg-surface-container-low">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent-purple/10" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg border border-[#f2f2f2] bg-surface/90 p-3 backdrop-blur-sm">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <Icon name="location_on" className="text-outline" />
                        Competitor Map
                      </span>
                      <span className="rounded-md bg-tertiary-container/10 px-2 py-1 text-xs font-semibold text-tertiary">
                        Favorable
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-[1440px] px-4 py-20 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-on-surface">Comprehensive Intelligence Suite</h2>
            <p className="mx-auto max-w-2xl text-lg text-on-surface-variant">
              Everything you need to validate your concept, outsmart competitors, and launch flawlessly.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURES_BENTO.map((f) => (
              <div
                key={f.title}
                className={`flex flex-col rounded-2xl border border-[#f2f2f2] bg-surface p-8 shadow-card transition-shadow hover:shadow-popover ${
                  f.span === 2 ? 'md:col-span-2' : ''
                } ${f.checklist ? 'md:flex-row md:items-center md:gap-8' : ''}`}
              >
                <div className={f.checklist ? 'flex-1' : ''}>
                  <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${f.iconBg}`}>
                    <Icon name={f.icon} className="text-2xl" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{f.title}</h3>
                  <p className="text-base text-on-surface-variant">{f.desc}</p>
                  {f.chip && (
                    <div className="mt-6 flex items-center gap-3 rounded-lg border border-accent-purple/20 bg-accent-purple/5 px-4 py-3">
                      <Icon name="check_circle" className="text-accent-purple" />
                      <span className="text-sm font-medium">{f.chip}</span>
                    </div>
                  )}
                  {f.pricing && (
                    <div className="mt-6 flex items-center gap-2">
                      <span className="text-outline line-through">$45.00</span>
                      <Icon name="arrow_forward" className="text-sm text-outline" />
                      <span className="text-xl font-semibold text-tertiary">$52.50</span>
                    </div>
                  )}
                </div>
                {f.visual === 'bars' && (
                  <div className="mt-8 flex h-32 items-end gap-2 rounded-xl border border-outline-variant/20 bg-surface-container-lowest px-4">
                    {[25, 50, 33, 75, 40].map((h, i) => (
                      <div key={i} className="w-full rounded-t-sm bg-primary/40" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                )}
                {f.checklist && (
                  <div className="mt-6 w-full rounded-xl border border-outline-variant/20 bg-surface-container-lowest p-4 md:mt-0 md:w-64">
                    {[100, 66, 80, 50].map((w, i) => (
                      <div key={i} className={`mb-3 flex items-center gap-3 ${i > 1 ? 'opacity-50' : ''}`}>
                        <div
                          className={`flex h-5 w-5 items-center justify-center rounded-md ${i < 2 ? 'bg-tertiary text-on-tertiary' : 'border-2 border-outline-variant'}`}
                        >
                          {i < 2 && <Icon name="check" className="text-[12px]" filled />}
                        </div>
                        <div className="h-2 flex-1 rounded-full bg-surface-variant" style={{ maxWidth: `${w}%` }} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-outline-variant/30 bg-surface-container-lowest">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row">
          <span className="text-lg font-bold">LocalEdge AI</span>
          <span className="text-xs text-secondary">© 2026 LocalEdge AI. Built for entrepreneurs.</span>
        </div>
      </footer>
    </>
  )
}

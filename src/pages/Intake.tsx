import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import type { Intake } from '@/types/intake'
import { defaultIntake } from '@/types/intake'
import { saveIntake, saveReport } from '@/lib/storage'
import { runFullAnalysis } from '@/lib/api'
import { Icon } from '@/components/ui/Icon'
import { CompetitorMap } from '@/components/ui/Primitives'
import { mockPlaces } from '@/lib/mockReport'

const STEPS = ['Concept', 'Location', 'Customer', 'Budget']

export function IntakePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Intake>(defaultIntake)
  const [loading, setLoading] = useState(false)
  const [progressMsg, setProgressMsg] = useState('')
  const [error, setError] = useState('')

  const update = (patch: Partial<Intake>) => setData((d) => ({ ...d, ...patch }))
  const progress = ((step + 1) / STEPS.length) * 100
  const places = mockPlaces(data)
  // Center the preview map on the mock competitor cluster so the dots always
  // render in view (live analysis geocodes the user's real city).
  const previewCenter = places.length
    ? {
        lat: places.reduce((s, p) => s + p.lat, 0) / places.length,
        lng: places.reduce((s, p) => s + p.lng, 0) / places.length,
      }
    : { lat: 40.7128, lng: -74.006 }

  const submit = async () => {
    setLoading(true)
    setError('')
    setProgressMsg('Preparing analysis…')
    saveIntake(data)
    try {
      const { report, usedFallback, fallbackReason } = await runFullAnalysis(data, setProgressMsg)
      saveReport(report)
      if (usedFallback && fallbackReason) {
        sessionStorage.setItem('localedge_fallback', fallbackReason)
      } else {
        sessionStorage.removeItem('localedge_fallback')
      }
      navigate('/validation')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed. Try again.')
    } finally {
      setLoading(false)
      setProgressMsg('')
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-center text-4xl font-bold tracking-tight text-on-surface md:text-5xl">Define Your Vision</h1>
      <p className="mb-10 mt-3 text-center text-lg text-on-surface-variant">
        Let's build the foundation for your next venture.
      </p>

      <div className="relative mb-10 flex items-center justify-between">
        <div className="absolute left-0 top-4 -z-10 h-1 w-full -translate-y-1/2 rounded-full bg-surface-variant" />
        <div
          className="absolute left-0 top-4 -z-10 h-1 -translate-y-1/2 rounded-full bg-primary transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold shadow-sm ${
                i <= step ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-outline'
              }`}
            >
              {i + 1}
            </div>
            <span className={`text-xs font-semibold ${i <= step ? 'text-primary' : 'text-outline'}`}>{label}</span>
          </div>
        ))}
      </div>

      {loading && progressMsg && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <Icon name="progress_activity" className="animate-spin text-primary" />
          <p className="text-sm font-medium text-on-surface">{progressMsg}</p>
        </div>
      )}

      <div className="glass-card relative overflow-hidden rounded-xl p-6 md:p-8">
        <div className="pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
          >
            <h2 className="mb-6 text-2xl font-bold text-on-surface">
              Step {step + 1}: {['The Concept', 'Location', 'Target Customer', 'Budget'][step]}
            </h2>

            {step === 0 && (
              <div className="space-y-6">
                <Field label="Business Name" value={data.businessName} onChange={(v) => update({ businessName: v })} placeholder="e.g. Artisanal Coffee Roasters" />
                <Field label="Industry / Type" value={data.businessType} onChange={(v) => update({ businessType: v })} />
                <Field label="Description (Optional)" value={data.businessDescription} onChange={(v) => update({ businessDescription: v })} multiline />
                <div className="flex items-start gap-3 rounded-lg border border-secondary/20 bg-secondary/5 p-4">
                  <Icon name="auto_awesome" className="text-secondary" filled />
                  <div>
                    <p className="text-sm font-medium text-on-surface">Powered by Perplexity Deep Research</p>
                    <p className="text-sm text-on-surface-variant">Live analysis uses Google Maps + AI market research (1–5 min).</p>
                  </div>
                </div>
              </div>
            )}
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="City" value={data.city} onChange={(v) => update({ city: v })} />
                  <Field label="State" value={data.state} onChange={(v) => update({ state: v })} />
                </div>
                <div>
                  <label className="text-sm font-medium text-on-surface">Radius (miles)</label>
                  <input type="range" min={1} max={25} value={data.radius} onChange={(e) => update({ radius: Number(e.target.value) })} className="mt-2 w-full" />
                  <p className="text-sm font-semibold text-primary">{data.radius} mi trade area</p>
                </div>
                <CompetitorMap places={places} center={previewCenter} />
                <p className="-mt-2 text-xs text-on-surface-variant">
                  Sample competitor density preview. Your live report geocodes{' '}
                  {data.city ? `${data.city}${data.state ? `, ${data.state}` : ''}` : 'your city'} and
                  pulls real competitors from Google Maps.
                </p>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-6">
                <Field label="Target Audience" value={data.audience} onChange={(v) => update({ audience: v })} />
                <Field label="Age Range" value={data.ageRange} onChange={(v) => update({ ageRange: v })} />
                <Field label="Income Range" value={data.incomeRange} onChange={(v) => update({ incomeRange: v })} />
              </div>
            )}
            {step === 3 && (
              <div className="space-y-6">
                <Field label="Startup Budget" value={data.startupBudget} onChange={(v) => update({ startupBudget: v })} />
                <Field label="Team Size" value={data.teamSize} onChange={(v) => update({ teamSize: v })} />
                <Field label="Timeline" value={data.timeline} onChange={(v) => update({ timeline: v })} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && <p className="mt-4 text-sm text-error">{error}</p>}

        <div className="mt-8 flex justify-between border-t border-outline-variant/30 pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0 || loading}
            className="rounded-lg border border-outline-variant px-6 py-2.5 text-sm font-medium disabled:opacity-40"
          >
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary shadow-sm hover:opacity-90"
            >
              Continue
              <Icon name="arrow_forward" className="text-sm" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary shadow-sm hover:opacity-90 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Icon name="progress_activity" className="animate-spin text-sm" />
                  Researching…
                </>
              ) : (
                <>
                  Generate Intelligence Report
                  <Icon name="auto_awesome" className="text-sm" filled />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  multiline,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  multiline?: boolean
  placeholder?: string
}) {
  const cls =
    'input-focus-ring mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3 text-base text-on-surface transition-all placeholder:text-outline/50'
  return (
    <div>
      <label className="text-sm font-medium text-on-surface">{label}</label>
      {multiline ? (
        <textarea className={cls} rows={4} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      ) : (
        <input className={cls} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      )}
    </div>
  )
}

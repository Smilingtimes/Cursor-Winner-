import { AreaChart, Area, XAxis, YAxis, PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useReport } from '@/hooks/useReport'
import { SectionHeader, GlassCard, MetricTile, InsightPanel, EmptyReport, ScoreRing } from '@/components/ui/Primitives'
import { JourneyNav } from '@/components/layout/JourneyNav'

const PIE_COLORS = ['#007AFF', '#6E56CF', '#34C759', '#FF9500', '#6B7280']

export function Financial() {
  const { report } = useReport()
  if (!report) return <><SectionHeader title="Financial Feasibility" /><EmptyReport /><JourneyNav /></>

  const f = report.financial

  return (
    <>
      <SectionHeader title="Financial Feasibility" subtitle="Projections and health score" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile label="Startup Cost" value={f.startupCost} />
        <MetricTile label="Monthly Expenses" value={f.monthlyExpenses} />
        <MetricTile label="Revenue Forecast" value={f.revenueForecast} />
        <MetricTile label="Break-even" value={f.breakEven} accent="#34C759" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Cash Flow Projection</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={f.cashFlowSeries}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stackId="1" stroke="#34C759" fill="#34C759" fillOpacity={0.3} />
                <Area type="monotone" dataKey="expenses" stackId="2" stroke="#FF3B30" fill="#FF3B30" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard>
          <h3 className="mb-4 font-semibold">Expense Breakdown</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={f.expenseBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {f.expenseBreakdown.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <GlassCard className="flex flex-col items-center justify-center">
          <h3 className="text-sm font-medium uppercase text-[#6B7280]">Financial Health</h3>
          <ScoreRing score={f.healthScore} size={140} />
        </GlassCard>
        <div className="lg:col-span-2">
          <InsightPanel title="AI Financial Insights" items={f.insights} />
        </div>
      </div>
      <JourneyNav />
    </>
  )
}

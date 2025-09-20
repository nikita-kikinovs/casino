import { MetricCard } from '@/features/dashboard/components/MetricCard'
import { formatCurrency } from '@/lib/formatters'

const KPIS = [
  { label: 'Active players', value: '1,248', helper: 'Last 24h' },
  { label: 'GGR (weekly)', value: formatCurrency(482_000_00), helper: 'Up 12% vs last week' },
  { label: 'Payout ratio', value: '94.2%', helper: 'Rolling 7-day average' }
]

const TREND_VALUES = [72, 65, 81, 90, 85, 97, 88]

export const AdminDashboardPage = () => (
  <div className="space-y-6">
    <div className="grid gap-4 md:grid-cols-3">
      {KPIS.map((kpi) => (
        <MetricCard key={kpi.label} label={kpi.label} value={kpi.value} helper={kpi.helper} />
      ))}
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Gross gaming revenue (last 7 days)</h3>
      <div className="mt-6 flex items-end gap-3">
        {TREND_VALUES.map((value, index) => (
          <div key={index} className="flex-1">
            <div
              className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400"
              style={{ height: `${value / 1.2}%`, minHeight: '48px' }}
            />
            <p className="mt-2 text-center text-xs text-slate-500">D{index + 1}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
)

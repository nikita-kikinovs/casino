import type { LimitSummary } from '../api/dashboard-api'
import { Button } from '@/components/ui/Button'

interface LimitsCardProps {
  limits: LimitSummary[]
  onManage?: () => void
}

const limitLabels: Record<LimitSummary['type'], string> = {
  deposit: 'Deposit limit',
  bet: 'Betting limit',
  loss: 'Loss limit'
}

export const LimitsCard: React.FC<LimitsCardProps> = ({ limits, onManage }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Responsible gaming limits</h3>
        <p className="text-sm text-slate-500">Configure daily, weekly, and monthly controls.</p>
      </div>
      {onManage && (
        <Button variant="secondary" onClick={onManage}>
          Manage limits
        </Button>
      )}
    </div>
    <ul className="mt-4 space-y-3 text-sm">
      {limits.map((limit) => (
        <li key={limit.type} className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3">
          <div>
            <p className="font-medium text-slate-700">{limitLabels[limit.type]}</p>
            <p className="text-xs text-slate-500">Applies {limit.window}</p>
          </div>
          <p className="text-sm font-semibold text-slate-900">
            {limit.current ? `$${(limit.current / 100).toLocaleString()}` : 'Not set'}
          </p>
        </li>
      ))}
    </ul>
  </div>
)

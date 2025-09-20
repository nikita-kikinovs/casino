import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/app/providers/auth-provider'

export const ResponsibleGamingPage = () => {
  const { user } = useAuth()
  const [limits, setLimits] = useState({
    dailyDeposit: 100_000,
    dailyBet: 50_000,
    dailyLoss: 75_000
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Responsible gaming controls</h1>
        <p className="text-sm text-slate-500">Configure personal limits and self-exclusion options.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Limits</h3>
          <p className="text-sm text-slate-500">Adjusting limits takes effect immediately and applies to all devices.</p>
          <form className="mt-4 space-y-4">
            {([
              ['dailyDeposit', 'Daily deposit limit'],
              ['dailyBet', 'Daily bet limit'],
              ['dailyLoss', 'Daily loss limit']
            ] as const).map(([field, label]) => (
              <div key={field}>
                <label className="block text-sm font-medium text-slate-700">{label}</label>
                <input
                  type="number"
                  min={0}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                  value={limits[field]}
                  onChange={(event) =>
                    setLimits((prev) => ({ ...prev, [field]: Number(event.target.value) }))
                  }
                />
              </div>
            ))}
            <Button type="button" className="w-full" onClick={() => alert('Limits saved (stub)')}>
              Save limits
            </Button>
          </form>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Self-exclusion</h3>
            <p className="text-sm text-slate-500">
              You can temporarily deactivate your account for cool-off periods, or permanently self-exclude from real-money play.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Button variant="secondary" onClick={() => alert('Cool-off initiated (stub)')}>
                Start 24h cool-off
              </Button>
              <Button variant="ghost" onClick={() => alert('Self-exclusion request captured (stub)')}>
                Permanently self-exclude
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
            <p className="font-semibold text-slate-700">Player</p>
            <p>{user?.email}</p>
            <p className="mt-3 text-xs">Requests sync with compliance services and audit trails automatically.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

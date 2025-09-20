import { useDashboardData } from '../hooks/useDashboardData'
import { BalanceCard } from '../components/BalanceCard'
import { MetricCard } from '../components/MetricCard'
import { RecentBetsTable } from '../components/RecentBetsTable'
import { LimitsCard } from '../components/LimitsCard'
import { formatCurrency, formatPercentage } from '@/lib/formatters'
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner'
import { EmptyState } from '@/components/feedback/EmptyState'

export const DashboardPage = () => {
  const { data, isFetching, isError, error } = useDashboardData()

  if (!data && isFetching) {
    return <LoadingSpinner />
  }

  if (isError) {
    return <EmptyState title="Unable to load insights" description={error instanceof Error ? error.message : 'Unknown error'} />
  }

  if (!data) {
    return <EmptyState title="No data available" description="We couldn't load dashboard metrics yet." />
  }

  const winRate = data.total_wagers_cents
    ? (data.total_winnings_cents / data.total_wagers_cents) * 100
    : 0

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr_1fr]">
        <BalanceCard wallet={data.wallet} />
        <MetricCard
          label="Lifetime winnings"
          value={formatCurrency(data.total_winnings_cents, data.wallet.currency)}
          helper={`Win rate ${formatPercentage(winRate)}`}
        />
        <MetricCard
          label="Total wagers"
          value={formatCurrency(data.total_wagers_cents, data.wallet.currency)}
          helper="Across all games and sessions"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Recent bets</h3>
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">Live data</span>
          </div>
          <RecentBetsTable bets={data.recent_bets} />
        </div>
        <LimitsCard limits={data.limits} />
      </div>
    </div>
  )
}

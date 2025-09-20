import type { BetSummary } from '../api/dashboard-api'
import { formatCurrency, formatDateTime } from '@/lib/formatters'

interface RecentBetsTableProps {
  bets: BetSummary[]
}

const statusStyles: Record<BetSummary['status'], string> = {
  pending: 'bg-amber-100 text-amber-700',
  won: 'bg-green-100 text-green-700',
  lost: 'bg-red-100 text-red-700',
  cancelled: 'bg-slate-100 text-slate-600'
}

export const RecentBetsTable: React.FC<RecentBetsTableProps> = ({ bets }) => {
  if (!bets.length) {
    return <p className="text-sm text-slate-500">No bets placed yet. Visit a game to start a session.</p>
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Game</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Payout</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Placed</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {bets.map((bet) => (
            <tr key={bet.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-700">{bet.game_name}</td>
              <td className="px-4 py-3 text-slate-600">{formatCurrency(bet.amount_cents, 'USD')}</td>
              <td className="px-4 py-3 text-slate-600">{formatCurrency(bet.payout_cents, 'USD')}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusStyles[bet.status]}`}>
                  {bet.status}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-500">{formatDateTime(bet.placed_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

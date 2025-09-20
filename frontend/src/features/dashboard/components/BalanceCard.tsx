import type { WalletSummary } from '../api/dashboard-api'
import { formatCurrency } from '@/lib/formatters'

interface BalanceCardProps {
  wallet: WalletSummary
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ wallet }) => (
  <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 p-6 text-white shadow-lg">
    <p className="text-sm text-brand-100">Current balance</p>
    <p className="mt-2 text-3xl font-semibold">{formatCurrency(wallet.balance_cents, wallet.currency)}</p>
    <p className="mt-4 text-xs text-brand-100">Updated {new Date(wallet.updated_at).toLocaleString()}</p>
  </div>
)

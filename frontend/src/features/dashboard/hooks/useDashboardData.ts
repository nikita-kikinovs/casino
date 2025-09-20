import { useQuery } from '@tanstack/react-query'
import { dashboardApi, type DashboardResponse } from '../api/dashboard-api'
import { useAuth } from '@/app/providers/auth-provider'

const FALLBACK_DATA: DashboardResponse = {
  wallet: {
    balance_cents: 125_000,
    currency: 'USD',
    updated_at: new Date().toISOString()
  },
  recent_bets: [
    {
      id: 'demo-1',
      game_name: 'Lucky Sevens',
      amount_cents: 5000,
      payout_cents: 0,
      status: 'lost',
      placed_at: new Date().toISOString()
    },
    {
      id: 'demo-2',
      game_name: 'Roulette Royale',
      amount_cents: 3000,
      payout_cents: 6000,
      status: 'won',
      placed_at: new Date(Date.now() - 3600_000).toISOString()
    }
  ],
  limits: [
    { type: 'deposit', current: 100_000, window: 'daily' },
    { type: 'bet', current: 50_000, window: 'daily' },
    { type: 'loss', current: null, window: 'weekly' }
  ],
  total_winnings_cents: 73_000,
  total_wagers_cents: 129_000
}

export const useDashboardData = () => {
  const { tokens } = useAuth()

  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => dashboardApi.fetch(tokens),
    retry: 0,
    placeholderData: FALLBACK_DATA,
    meta: {
      fallback: FALLBACK_DATA
    }
  })
}

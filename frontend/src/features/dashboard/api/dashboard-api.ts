import { apiClient } from '@/lib/api/client'
import type { AuthTokens } from '@/lib/api/types'

export interface WalletSummary {
  balance_cents: number
  currency: string
  updated_at: string
}

export interface BetSummary {
  id: string
  game_name: string
  amount_cents: number
  payout_cents: number
  status: 'pending' | 'won' | 'lost' | 'cancelled'
  placed_at: string
}

export interface LimitSummary {
  type: 'deposit' | 'bet' | 'loss'
  current: number | null
  window: 'daily' | 'weekly' | 'monthly'
}

export interface DashboardResponse {
  wallet: WalletSummary
  recent_bets: BetSummary[]
  limits: LimitSummary[]
  total_winnings_cents: number
  total_wagers_cents: number
}

export const dashboardApi = {
  fetch: (tokens: AuthTokens | null) =>
    apiClient.get<DashboardResponse>('/dashboard', { tokens })
}

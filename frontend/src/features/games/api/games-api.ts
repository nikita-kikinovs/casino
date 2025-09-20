import { apiClient } from '@/lib/api/client'
import type { AuthTokens } from '@/lib/api/types'

export interface GameSummary {
  id: string
  name: string
  slug: string
  game_type: 'slots' | 'roulette' | 'blackjack' | 'other'
  rtp: number
  enabled: boolean
  metadata: Record<string, unknown>
}

export interface GameDetail extends GameSummary {
  description?: string
  volatility?: 'low' | 'medium' | 'high'
  max_payout_cents?: number
}

export const gamesApi = {
  async list(tokens: AuthTokens | null): Promise<GameSummary[]> {
    const response = await apiClient.get<{ data: GameSummary[] }>('/games', { tokens })
    return response.data
  },
  async find(slug: string, tokens: AuthTokens | null): Promise<GameDetail> {
    const response = await apiClient.get<{ data: GameDetail }>(`/games/${slug}`, { tokens })
    return response.data
  }
}

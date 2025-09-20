import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import type { GameDetail, GameSummary } from '../api/games-api'
import { gamesApi } from '../api/games-api'
import { useAuth } from '@/app/providers/auth-provider'

const FALLBACK_GAMES: GameSummary[] = [
  {
    id: 'demo-slots',
    name: 'Lucky Sevens',
    slug: 'lucky-sevens',
    game_type: 'slots',
    rtp: 96.5,
    enabled: true,
    metadata: { volatility: 'medium' }
  },
  {
    id: 'demo-roulette',
    name: 'Roulette Royale',
    slug: 'roulette-royale',
    game_type: 'roulette',
    rtp: 97.3,
    enabled: true,
    metadata: { wheel: 'European' }
  }
]

const FALLBACK_GAME_DETAIL: GameDetail = {
  id: 'demo-slots',
  name: 'Lucky Sevens',
  slug: 'lucky-sevens',
  game_type: 'slots',
  rtp: 96.5,
  enabled: true,
  metadata: { volatility: 'medium' },
  description: 'A sample slot machine with fair odds and a provably fair RNG.',
  volatility: 'medium',
  max_payout_cents: 250_000
}

export const useGames = () => {
  const { tokens } = useAuth()

  return useQuery<GameSummary[]>({
    queryKey: ['games'],
    queryFn: () => gamesApi.list(tokens),
    placeholderData: FALLBACK_GAMES
  })
}

export const useGameDetail = (slug: string) => {
  const { tokens } = useAuth()

  return useSuspenseQuery<GameDetail>({
    queryKey: ['games', slug],
    queryFn: () => gamesApi.find(slug, tokens),
    initialData: FALLBACK_GAME_DETAIL
  })
}

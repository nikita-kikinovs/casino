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

type JsonApiResource<Attributes> = {
  id: string
  type: string
  attributes: Attributes
}

type JsonApiCollectionDocument<Resource> = {
  data: Resource[]
}

type JsonApiSingleDocument<Resource> = {
  data: Resource
}

type BaseGameSummaryAttributes = Omit<GameSummary, 'id' | 'rtp' | 'metadata'> & {
  rtp?: number | string | null
  metadata?: Record<string, unknown> | null
}

type BaseGameDetailAttributes = Omit<GameDetail, 'id' | 'rtp' | 'metadata'> & {
  rtp?: number | string | null
  metadata?: Record<string, unknown> | null
}

type GameSummaryResource = JsonApiResource<BaseGameSummaryAttributes>
type GameDetailResource = JsonApiResource<BaseGameDetailAttributes>

const normalizeRtp = (rtp: number | string | null | undefined) => {
  if (rtp === null || rtp === undefined) return 0
  const value = typeof rtp === 'number' ? rtp : Number(rtp)
  return Number.isFinite(value) ? value : 0
}

const normalizeMetadata = (metadata: Record<string, unknown> | null | undefined) => metadata ?? {}

const deserializeGameSummary = (resource: GameSummaryResource): GameSummary => {
  const { attributes } = resource
  return {
    id: resource.id,
    name: attributes.name,
    slug: attributes.slug,
    game_type: attributes.game_type,
    enabled: attributes.enabled,
    rtp: normalizeRtp(attributes.rtp),
    metadata: normalizeMetadata(attributes.metadata)
  }
}

const deserializeGameDetail = (resource: GameDetailResource): GameDetail => {
  const { attributes } = resource
  return {
    id: resource.id,
    name: attributes.name,
    slug: attributes.slug,
    game_type: attributes.game_type,
    enabled: attributes.enabled,
    rtp: normalizeRtp(attributes.rtp),
    metadata: normalizeMetadata(attributes.metadata),
    description: attributes.description,
    volatility: attributes.volatility,
    max_payout_cents: attributes.max_payout_cents
  }
}

export const gamesApi = {
  async list(tokens: AuthTokens | null): Promise<GameSummary[]> {
    const response = await apiClient.get<JsonApiCollectionDocument<GameSummaryResource>>('/games', { tokens })
    return response.data.map(deserializeGameSummary)
  },
  async find(slug: string, tokens: AuthTokens | null): Promise<GameDetail> {
    const response = await apiClient.get<JsonApiSingleDocument<GameDetailResource>>(`/games/${slug}`, { tokens })
    return deserializeGameDetail(response.data)
  }
}

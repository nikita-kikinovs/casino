export type UserRole = 'player' | 'admin'

export interface ApiUser {
  id: string
  email: string
  role: UserRole
  otp_enabled: boolean
  preferred_locale: string
  self_excluded: boolean
  confirmed_at?: string | null
  created_at?: string
  wallet?: {
    id: string
    balance_cents: number
    currency: string
  }
}

export interface AuthTokens {
  access: string
  refresh: string
  csrf: string
  token_type?: string
  expires_in?: number
}

export interface AuthResponse {
  user: ApiUser
  tokens: AuthTokens
}

export interface ApiError {
  status: string
  message: string
  request_id?: string
  errors?: Record<string, string | string[]>
}

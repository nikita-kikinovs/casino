import { apiClient } from '@/lib/api/client'
import type { AuthResponse } from '@/lib/api/types'

export interface SignInPayload {
  email: string
  password: string
  totp_code?: string
  backup_code?: string
}

export interface SignUpPayload {
  email: string
  password: string
  password_confirmation: string
  preferred_locale?: string
}

export const authApi = {
  signIn: (payload: SignInPayload) =>
    apiClient.post<AuthResponse>('/auth/sign_in', { user: payload }, { auth: false }),
  signUp: (payload: SignUpPayload) =>
    apiClient.post<AuthResponse>('/auth', { user: payload }, { auth: false }),
  verifyEmail: (token: string) =>
    apiClient.post<{ message: string }>('/auth/confirmation', { confirmation_token: token }, { auth: false }),
  refreshTokens: (refreshToken: string, csrfToken: string) =>
    apiClient.post<AuthResponse>(
      '/auth/refresh',
      { refresh_token: refreshToken },
      { auth: false, headers: { 'X-CSRF-Token': csrfToken } }
    )
}

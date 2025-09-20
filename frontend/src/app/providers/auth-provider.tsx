/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authApi, type SignInPayload, type SignUpPayload } from '@/features/auth/api/auth-api'
import type { ApiUser, AuthResponse, AuthTokens } from '@/lib/api/types'
import { apiRequest } from '@/lib/api/client'

const STORAGE_KEY = 'casino.auth.state'

interface AuthState {
  user: ApiUser | null
  tokens: AuthTokens | null
}

export interface AuthContextValue extends AuthState {
  isAuthenticated: boolean
  isLoading: boolean
  signIn: (payload: SignInPayload) => Promise<AuthResponse>
  signUp: (payload: SignUpPayload) => Promise<AuthResponse>
  signOut: () => void
  refresh: () => Promise<void>
  updateUser: (updater: (prev: ApiUser | null) => ApiUser | null) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

const initialState: AuthState = {
  user: null,
  tokens: null
}

function persistState(state: AuthState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function readState(): AuthState {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return initialState

  try {
    const parsed = JSON.parse(raw) as AuthState
    return parsed
  } catch (error) {
    console.warn('Failed to parse auth state, resetting', error)
    localStorage.removeItem(STORAGE_KEY)
    return initialState
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [{ user, tokens }, setState] = useState<AuthState>(() => readState())
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    persistState({ user, tokens })
  }, [user, tokens])

  const applyAuthResponse = useCallback((response: AuthResponse) => {
    const { user: nextUser, tokens: nextTokens } = response
    setState({ user: nextUser, tokens: nextTokens })
    return response
  }, [])

  const signIn = useCallback(async (payload: SignInPayload) => {
    setIsLoading(true)
    try {
      const response = await authApi.signIn(payload)
      return applyAuthResponse(response)
    } finally {
      setIsLoading(false)
    }
  }, [applyAuthResponse])

  const signUp = useCallback(async (payload: SignUpPayload) => {
    setIsLoading(true)
    try {
      const response = await authApi.signUp(payload)
      return applyAuthResponse(response)
    } finally {
      setIsLoading(false)
    }
  }, [applyAuthResponse])

  const signOut = useCallback(() => {
    setState(initialState)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const refresh = useCallback(async () => {
    if (!tokens?.refresh || !tokens?.csrf) return

    const response = await authApi.refreshTokens(tokens.refresh, tokens.csrf)
    applyAuthResponse(response)
  }, [tokens, applyAuthResponse])

  const updateUser = useCallback((updater: (prev: ApiUser | null) => ApiUser | null) => {
    setState((prev) => ({ ...prev, user: updater(prev.user) }))
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    tokens,
    isAuthenticated: Boolean(user && tokens?.access),
    isLoading,
    signIn,
    signUp,
    signOut,
    refresh,
    updateUser
  }), [user, tokens, isLoading, signIn, signUp, signOut, refresh, updateUser])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}

export function useAuthorizedApi() {
  const { tokens } = useAuth()

  return useCallback(<T,>(path: string, init?: RequestInit) =>
    apiRequest<T>(path, {
      ...(init ?? {}),
      tokens,
      auth: true
    }), [tokens])
}

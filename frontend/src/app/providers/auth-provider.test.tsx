import type { ReactNode } from 'react'
import { act } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { vi, describe, it, beforeEach, afterEach, expect } from 'vitest'
import { AuthProvider, useAuth } from './auth-provider'
import type { ApiUser, AuthTokens } from '@/lib/api/types'

const STORAGE_KEY = 'casino.auth.state'

const sampleUser: ApiUser = {
  id: 'user-1',
  email: 'user@example.com',
  role: 'player',
  otp_enabled: false,
  preferred_locale: 'en',
  self_excluded: false
}

const sampleTokens: AuthTokens = {
  access: 'access-token',
  refresh: 'refresh-token',
  csrf: 'csrf-token'
}

const AuthStateViewer = () => {
  const { isAuthenticated } = useAuth()
  return <span data-testid="auth-status">{isAuthenticated ? 'signed-in' : 'signed-out'}</span>
}

const renderWithProvider = (ui: ReactNode) =>
  render(<AuthProvider>{ui}</AuthProvider>)

describe('AuthProvider session expiry', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.useRealTimers()
    vi.clearAllTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllTimers()
  })

  it('immediately signs out when persisted session is already expired', async () => {
    const expiredState = {
      user: sampleUser,
      tokens: sampleTokens,
      expiresAt: Date.now() - 1_000
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expiredState))

    renderWithProvider(<AuthStateViewer />)

    expect(await screen.findByTestId('auth-status')).toHaveTextContent('signed-out')

    await waitFor(() => {
      const stored = localStorage.getItem(STORAGE_KEY)
      expect(stored).not.toBeNull()
      expect(JSON.parse(stored as string)).toMatchObject({
        user: null,
        tokens: null,
        expiresAt: null
      })
    })
  })

  it('automatically signs out when the session expiration timeout elapses', async () => {
    vi.useFakeTimers()
    const timeoutSpy = vi.spyOn(globalThis, 'setTimeout')
    const now = new Date('2025-01-01T00:00:00Z')
    vi.setSystemTime(now)

    const expiresAt = now.getTime() + 1_000
    const activeState = {
      user: sampleUser,
      tokens: sampleTokens,
      expiresAt
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activeState))

    renderWithProvider(<AuthStateViewer />)

    await act(async () => {
      await Promise.resolve()
    })

    expect(screen.getByTestId('auth-status')).toHaveTextContent('signed-in')
    const storedState = JSON.parse(localStorage.getItem(STORAGE_KEY) as string)
    expect(storedState.expiresAt).toBe(expiresAt)

    expect(timeoutSpy).toHaveBeenCalled()
    const [callback, delay] = timeoutSpy.mock.calls.at(-1) ?? []
    expect(delay).toBe(1_000)

    await act(async () => {
      ;(callback as () => void)()
    })
    await act(async () => {
      await Promise.resolve()
    })

    const clearedState = JSON.parse(localStorage.getItem(STORAGE_KEY) as string)
    expect(clearedState).toMatchObject({
      user: null,
      tokens: null,
      expiresAt: null
    })
    const statusEl = screen.getByTestId('auth-status')
    expect(statusEl).toHaveTextContent('signed-out')

    timeoutSpy.mockRestore()
  })
})

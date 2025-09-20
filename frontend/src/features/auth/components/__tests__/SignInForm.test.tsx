import { fireEvent, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SignInForm } from '../SignInForm'
import { renderWithProviders } from '@/test/test-utils'
import type { AuthContextValue } from '@/app/providers/auth-provider'

const responseStub = {
  user: { id: '1', email: 'stub@example.com', role: 'player' as const, otp_enabled: false, preferred_locale: 'en', self_excluded: false },
  tokens: { access: 'token', refresh: 'refresh', csrf: 'csrf' }
}

const baseAuthValue: Partial<AuthContextValue> = {
  signIn: vi.fn().mockResolvedValue(responseStub),
  isLoading: false
}

describe('SignInForm', () => {
  it('validates required fields', async () => {
    renderWithProviders(<SignInForm />, { authValue: baseAuthValue })

    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }))

    expect(await screen.findAllByText(/please/i)).toHaveLength(1)
  })

  it('invokes signIn on submit', async () => {
    const signIn = vi.fn().mockResolvedValue(responseStub)

    renderWithProviders(<SignInForm />, { authValue: { ...baseAuthValue, signIn } })

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'Password123!' } })
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => expect(signIn).toHaveBeenCalledWith({ email: 'test@example.com', password: 'Password123!', totp_code: '' }))
  })
})

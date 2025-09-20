import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DashboardPage } from '../DashboardPage'
import { renderWithProviders } from '@/test/test-utils'

describe('DashboardPage', () => {
  it('renders fallback metrics', async () => {
    renderWithProviders(<DashboardPage />, { authValue: { isAuthenticated: true } })

    expect(await screen.findByText(/Current balance/i)).toBeInTheDocument()
    expect(screen.getByText(/Recent bets/i)).toBeInTheDocument()
  })
})

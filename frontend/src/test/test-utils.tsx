import { render } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import type { ReactElement } from 'react'
import { AuthContext, AuthProvider } from '@/app/providers/auth-provider'
import type { AuthContextValue } from '@/app/providers/auth-provider'

const createTestClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false }
    }
  })

type RenderOptions = {
  route?: string
  authValue?: Partial<AuthContextValue>
}

const tokenStub = { access: '', refresh: '', csrf: '' }
const stubUser = {
  id: 'test-user',
  email: 'test@example.com',
  role: 'player' as const,
  otp_enabled: false,
  preferred_locale: 'en',
  self_excluded: false
}

const defaultAuthValue: AuthContextValue = {
  user: null,
  tokens: null,
  expiresAt: null,
  isAuthenticated: false,
  isLoading: false,
  signIn: async () => ({ user: stubUser, tokens: tokenStub }),
  signUp: async () => ({ user: stubUser, tokens: tokenStub }),
  signOut: () => undefined,
  refresh: async () => undefined,
  updateUser: () => undefined
}

export function renderWithProviders(ui: ReactElement, options: RenderOptions = {}) {
  const queryClient = createTestClient()
  const { route = '/', authValue } = options

  window.history.pushState({}, 'Test page', route)

  const authNode = authValue ? (
    <AuthContext.Provider value={{ ...defaultAuthValue, ...authValue }}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AuthContext.Provider>
  ) : (
    <AuthProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AuthProvider>
  )

  return render(
    <QueryClientProvider client={queryClient}>{authNode}</QueryClientProvider>
  )
}

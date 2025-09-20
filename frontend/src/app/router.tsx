import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { ProtectedRoute } from '@/app/components/ProtectedRoute'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { GamesListPage } from '@/features/games/pages/GamesListPage'
import { GameDetailPage } from '@/features/games/pages/GameDetailPage'
import { ResponsibleGamingPage } from '@/features/responsible/pages/ResponsibleGamingPage'
import { AdminDashboardPage } from '@/features/admin/pages/AdminDashboardPage'
import { AdminUsersPage } from '@/features/admin/pages/AdminUsersPage'
import { AdminGamesPage } from '@/features/admin/pages/AdminGamesPage'
import { AdminBetsPage } from '@/features/admin/pages/AdminBetsPage'
import { SignInPage } from '@/features/auth/pages/SignInPage'
import { SignUpPage } from '@/features/auth/pages/SignUpPage'
import { TwoFactorPage } from '@/features/auth/pages/TwoFactorPage'
import { VerifyEmailPage } from '@/features/auth/pages/VerifyEmailPage'
import { useAuth } from '@/app/providers/auth-provider'
import { useEffect } from 'react'

const NotFound = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
    <h2 className="text-2xl font-semibold text-slate-900">Page not found</h2>
    <p className="mt-2 text-sm text-slate-500">The route you requested does not exist.</p>
  </div>
)

const RedirectAuthenticated = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth()
  useEffect(() => {
    // no-op, hook ensures context consumption
  }, [isAuthenticated])
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="games" element={<GamesListPage />} />
          <Route path="games/:slug" element={<GameDetailPage />} />
          <Route path="responsible-gaming" element={<ResponsibleGamingPage />} />

          <Route element={<ProtectedRoute requireAdmin />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="games" element={<AdminGamesPage />} />
              <Route path="bets" element={<AdminBetsPage />} />
            </Route>
          </Route>
        </Route>
      </Route>

      <Route path="auth" element={<RedirectAuthenticated><AuthLayout /></RedirectAuthenticated>}>
        <Route index element={<Navigate to="sign-in" replace />} />
        <Route path="sign-in" element={<SignInPage />} />
        <Route path="sign-up" element={<SignUpPage />} />
        <Route path="verify-email" element={<VerifyEmailPage />} />
        <Route path="two-factor" element={<TwoFactorPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
)

import { useLocation } from 'react-router-dom'
import { TwoFactorForm } from '../components/TwoFactorForm'
import type { SignInPayload } from '../api/auth-api'

export const TwoFactorPage = () => {
  const location = useLocation()
  const context = (location.state as { context?: SignInPayload } | undefined)?.context

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Two-factor authentication</h2>
        <p className="text-sm text-slate-500">Enter the code from your authenticator app to continue.</p>
      </div>
      <TwoFactorForm context={context} />
    </div>
  )
}

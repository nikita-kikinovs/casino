import { useState } from 'react'
import { SignInForm } from '../components/SignInForm'
import { TwoFactorForm } from '../components/TwoFactorForm'
import type { SignInPayload } from '../api/auth-api'

export const SignInPage = () => {
  const [context, setContext] = useState<SignInPayload | null>(null)

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Sign in to your account</h2>
        <p className="text-sm text-slate-500">Access real-time dashboards, manage players, and monitor bets.</p>
      </div>
      {!context ? (
        <SignInForm onTwoFactorRequired={setContext} />
      ) : (
        <TwoFactorForm context={context} />
      )}
    </div>
  )
}

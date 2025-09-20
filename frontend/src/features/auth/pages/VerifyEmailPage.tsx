import { VerifyEmailNotice } from '../components/VerifyEmailNotice'

export const VerifyEmailPage = () => (
  <div className="space-y-5">
    <div>
      <h2 className="text-xl font-semibold text-slate-900">Almost there</h2>
      <p className="text-sm text-slate-500">Activate your account from the confirmation email we just sent.</p>
    </div>
    <VerifyEmailNotice />
  </div>
)

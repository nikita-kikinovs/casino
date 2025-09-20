import { SignUpForm } from '../components/SignUpForm'

export const SignUpPage = () => (
  <div className="space-y-5">
    <div>
      <h2 className="text-xl font-semibold text-slate-900">Create a secure operator account</h2>
      <p className="text-sm text-slate-500">We’ll send a confirmation email before granting dashboard access.</p>
    </div>
    <SignUpForm />
  </div>
)

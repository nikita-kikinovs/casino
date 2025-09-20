import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'

export const VerifyEmailNotice = () => {
  const navigate = useNavigate()

  return (
    <div className="space-y-4 text-sm text-slate-600">
      <p>
        A verification link has been sent to your email. Please confirm your account to unlock the full dashboard and betting
        experience.
      </p>
      <Button variant="secondary" className="w-full" onClick={() => navigate('/auth/sign-in')}>
        Back to sign in
      </Button>
    </div>
  )
}

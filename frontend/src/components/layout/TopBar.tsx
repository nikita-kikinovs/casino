import { Button } from '@/components/ui/Button'
import { useAuth } from '@/app/providers/auth-provider'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

export const TopBar = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const initials = useMemo(() => {
    if (!user?.email) return 'U'
    return user.email.charAt(0).toUpperCase()
  }, [user])

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-8">
      <div>
        <p className="text-sm text-slate-500">Welcome back,</p>
        <p className="text-base font-semibold text-slate-800">{user?.email ?? 'Guest'}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
          {initials}
        </div>
        <Button
          variant="ghost"
          onClick={() => {
            signOut()
            navigate('/auth/sign-in')
          }}
        >
          Sign out
        </Button>
      </div>
    </header>
  )
}

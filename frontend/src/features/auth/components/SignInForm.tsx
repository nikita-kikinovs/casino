import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/app/providers/auth-provider'
import { useState } from 'react'
import type { SignInPayload } from '../api/auth-api'

const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  totp_code: z.string().optional()
})

type SignInSchema = z.infer<typeof signInSchema>

type ApiErrorShape = {
  status?: string
  message?: string
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message
  if (typeof error === 'object' && error && 'message' in error) {
    const message = (error as ApiErrorShape).message
    return typeof message === 'string' ? message : undefined
  }
  return undefined
}

function isTotpRequired(error: unknown): error is ApiErrorShape {
  return typeof error === 'object' && error !== null && (error as ApiErrorShape).status === 'totp_required'
}

interface SignInFormProps {
  onTwoFactorRequired?: (context: SignInPayload) => void
}

export const SignInForm: React.FC<SignInFormProps> = ({ onTwoFactorRequired }) => {
  const { signIn, isLoading } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '', totp_code: '' }
  })

  const onSubmit = handleSubmit(async (values) => {
    setError(null)
    try {
      await signIn(values)
    } catch (err) {
      if (isTotpRequired(err)) {
        onTwoFactorRequired?.({ email: values.email, password: values.password })
        return
      }
      setError(getErrorMessage(err) ?? 'Unable to sign in. Please try again.')
    }
  })

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
        <input id="email"
          type="email"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          placeholder="you@example.com"
          {...register('email')}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
        <input id="password"
          type="password"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          {...register('password')}
        />
        {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="totp_code">TOTP code (optional)</label>
        <input id="totp_code"
          type="text"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          placeholder="123456"
          {...register('totp_code')}
        />
      </div>
      {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  )
}

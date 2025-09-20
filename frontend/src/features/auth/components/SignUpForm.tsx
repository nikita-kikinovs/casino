import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/app/providers/auth-provider'
import { useState } from 'react'

const signUpSchema = z.object({
  email: z.string().email('Please provide a valid email'),
  password: z.string().min(12, 'Passwords must be at least 12 characters'),
  password_confirmation: z.string(),
  preferred_locale: z.string().optional()
}).superRefine((data, ctx) => {
  if (data.password !== data.password_confirmation) {
    ctx.addIssue({
      path: ['password_confirmation'],
      code: z.ZodIssueCode.custom,
      message: 'Passwords do not match'
    })
  }
})

type SignUpSchema = z.infer<typeof signUpSchema>

export const SignUpForm = () => {
  const { signUp, isLoading } = useAuth()
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', password: '', password_confirmation: '', preferred_locale: 'en' }
  })

  const onSubmit = handleSubmit(async (values) => {
    setError(null)
    setMessage(null)
    try {
      await signUp({
        ...values,
        preferred_locale: values.preferred_locale ?? 'en'
      })
      setMessage('Account created! Please check your inbox to confirm your email address.')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : undefined
      setError(message ?? 'Unable to create account right now.')
    }
  })

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="sign-up-email">Email</label>
        <input id="sign-up-email"
          type="email"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          {...register('email')}
        />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="sign-up-password">Password</label>
        <input id="sign-up-password"
          type="password"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          {...register('password')}
        />
        {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="sign-up-confirm">Confirm password</label>
        <input id="sign-up-confirm"
          type="password"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          {...register('password_confirmation')}
        />
        {errors.password_confirmation && <p className="mt-1 text-xs text-red-500">{errors.password_confirmation.message}</p>}
      </div>
      {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>}
      {message && <div className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">{message}</div>}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  )
}

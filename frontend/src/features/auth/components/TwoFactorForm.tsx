import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/app/providers/auth-provider'
import { useState } from 'react'
import type { SignInPayload } from '../api/auth-api'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  totp_code: z.string().min(6, 'Enter your 6-digit code')
})

type Schema = z.infer<typeof schema>

interface TwoFactorFormProps {
  context?: SignInPayload
}

export const TwoFactorForm: React.FC<TwoFactorFormProps> = ({ context }) => {
  const { signIn, isLoading } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<Schema>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: context?.email ?? '',
      password: context?.password ?? '',
      totp_code: ''
    }
  })

  const onSubmit = handleSubmit(async (values) => {
    setError(null)
    try {
      await signIn(values)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : undefined
      setError(message ?? 'Unable to verify code, please try again.')
    }
  })

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <p className="text-sm text-slate-600">
        Enter the 6-digit verification code from your authenticator app. You can also use a backup code if needed.
      </p>
      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="totp">Verification code</label>
        <input id="totp"
          type="text"
          inputMode="numeric"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tracking-widest focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          placeholder="123456"
          {...register('totp_code')}
        />
        {errors.totp_code && <p className="mt-1 text-xs text-red-500">{errors.totp_code.message}</p>}
      </div>
      {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Verifying…' : 'Verify'}
      </Button>
    </form>
  )
}

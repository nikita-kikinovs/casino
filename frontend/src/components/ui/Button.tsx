import type { ButtonHTMLAttributes } from 'react'
import { forwardRef } from 'react'
import { twMerge } from 'tailwind-merge'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  fullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500',
  secondary: 'bg-white text-brand-700 border border-brand-200 hover:bg-brand-50 focus-visible:ring-brand-300',
  ghost: 'bg-transparent text-brand-600 hover:bg-brand-50 focus-visible:ring-brand-300'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = 'primary', fullWidth, ...props }, ref) => (
  <button
    ref={ref}
    className={twMerge(
      'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
      variantClasses[variant],
      fullWidth ? 'w-full' : undefined,
      className
    )}
    {...props}
  />
))

Button.displayName = 'Button'

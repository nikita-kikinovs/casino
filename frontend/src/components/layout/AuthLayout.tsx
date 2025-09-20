import { Outlet, NavLink } from 'react-router-dom'

const authLinks = [
  { to: '/auth/sign-in', label: 'Sign In' },
  { to: '/auth/sign-up', label: 'Create Account' }
]

export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <div className="flex flex-1 flex-col justify-between bg-brand-700 px-8 py-10 text-brand-50">
        <div>
          <p className="text-sm uppercase tracking-widest text-brand-200">Casino Platform</p>
          <h1 className="mt-4 text-3xl font-bold">Secure Gaming Administration</h1>
          <p className="mt-3 max-w-sm text-sm text-brand-100">
            Manage players, wallets, and games with a security-first toolkit that keeps your operations compliant.
          </p>
        </div>
        <p className="text-xs text-brand-200">All activity is monitored and audited for fairness and compliance.</p>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md space-y-6">
          <nav className="flex items-center justify-between">
            {authLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${isActive ? 'text-brand-600' : 'text-slate-500 hover:text-brand-500'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}

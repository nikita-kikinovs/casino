import { NavLink } from 'react-router-dom'
import { useAuth } from '@/app/providers/auth-provider'
import { twMerge } from 'tailwind-merge'

const navItems = [
  { to: '/', label: 'Dashboard', exact: true },
  { to: '/games', label: 'Games' },
  { to: '/responsible-gaming', label: 'Limits' }
]

const adminItems = [
  { to: '/admin', label: 'Admin Dashboard' },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/games', label: 'Games' },
  { to: '/admin/bets', label: 'Bets' }
]

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  twMerge(
    'block rounded-md px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  )

export const Sidebar = () => {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'

  return (
    <aside className="hidden w-64 flex-shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="flex h-16 items-center px-6 text-lg font-semibold text-brand-700">
        Casino Console
      </div>
      <nav className="flex-1 space-y-1 px-4 py-6">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={linkClasses} end={item.exact}>
            {item.label}
          </NavLink>
        ))}
        {isAdmin && (
          <div className="mt-8 space-y-1">
            <p className="px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Admin</p>
            {adminItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClasses} end={item.to === '/admin'}>
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
      <div className="px-4 py-4 text-xs text-slate-400">
        v1.0.0 · All times displayed in your local timezone.
      </div>
    </aside>
  )
}

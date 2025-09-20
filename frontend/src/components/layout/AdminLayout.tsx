import { Outlet } from 'react-router-dom'

export const AdminLayout = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Admin Console</h1>
        <p className="text-sm text-slate-500">Manage players, games, and settlements.</p>
      </div>
      <Outlet />
    </div>
  )
}

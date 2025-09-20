const USERS = [
  { id: '1', email: 'player1@example.com', status: 'active', balance: '$1,250.00', lastActive: '2m ago' },
  { id: '2', email: 'player2@example.com', status: 'cool-off', balance: '$420.00', lastActive: '1h ago' },
  { id: '3', email: 'vip@example.com', status: 'vip', balance: '$12,400.00', lastActive: 'Just now' }
]

export const AdminUsersPage = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-slate-900">Players</h3>
    <p className="text-sm text-slate-500">Monitor player status, limits, and balances.</p>
    <div className="mt-4 overflow-hidden rounded-xl border border-slate-100">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Balance</th>
            <th className="px-4 py-3">Last activity</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {USERS.map((user) => (
            <tr key={user.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-700">{user.email}</td>
              <td className="px-4 py-3 text-slate-600">{user.status}</td>
              <td className="px-4 py-3 text-slate-600">{user.balance}</td>
              <td className="px-4 py-3 text-slate-500">{user.lastActive}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

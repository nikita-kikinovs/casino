const BETS = [
  { id: 'bet-1', player: 'player1@example.com', game: 'Lucky Sevens', amount: '$50.00', status: 'won', createdAt: 'Just now' },
  { id: 'bet-2', player: 'player2@example.com', game: 'Roulette Royale', amount: '$25.00', status: 'lost', createdAt: '3m ago' },
  { id: 'bet-3', player: 'player3@example.com', game: 'Blackjack Pro', amount: '$100.00', status: 'pending', createdAt: '8m ago' }
]

export const AdminBetsPage = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-slate-900">Real-time bet feed</h3>
    <p className="text-sm text-slate-500">
      Monitor high-value wagers and intervene with manual settlements when necessary.
    </p>
    <div className="mt-4 space-y-3">
      {BETS.map((bet) => (
        <div key={bet.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
          <div>
            <p className="font-semibold text-slate-700">{bet.player}</p>
            <p className="text-xs text-slate-500">{bet.game}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-slate-700">{bet.amount}</p>
            <p className="text-xs text-slate-500">{bet.status} · {bet.createdAt}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

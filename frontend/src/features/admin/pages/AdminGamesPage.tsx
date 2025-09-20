const GAMES = [
  { id: 'slots', name: 'Lucky Sevens', status: 'active', rtp: '96.5%', sessions: 452 },
  { id: 'roulette', name: 'Roulette Royale', status: 'maintenance', rtp: '97.3%', sessions: 188 },
  { id: 'blackjack', name: 'Blackjack Pro', status: 'active', rtp: '98.1%', sessions: 312 }
]

export const AdminGamesPage = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <h3 className="text-lg font-semibold text-slate-900">Games catalogue</h3>
    <p className="text-sm text-slate-500">Toggle games, adjust RTP, and review session volumes.</p>
    <div className="mt-4 grid gap-4 md:grid-cols-3">
      {GAMES.map((game) => (
        <div key={game.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-700">{game.name}</p>
          <p className="text-xs uppercase text-slate-500">{game.status}</p>
          <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
            <span>RTP {game.rtp}</span>
            <span>{game.sessions} sessions</span>
          </div>
          <button className="mt-4 w-full rounded-lg border border-brand-200 px-3 py-2 text-sm font-semibold text-brand-600 transition hover:bg-brand-50">
            Manage game
          </button>
        </div>
      ))}
    </div>
  </div>
)

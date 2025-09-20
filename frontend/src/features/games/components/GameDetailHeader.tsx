import type { GameDetail } from '../api/games-api'

interface Props {
  game: GameDetail
}

export const GameDetailHeader: React.FC<Props> = ({ game }) => {
  const volatilityValue = game.metadata?.['volatility']
  const volatility = typeof volatilityValue === 'string' ? volatilityValue : undefined

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500">Game overview</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">{game.name}</h1>
        <p className="mt-2 text-sm text-slate-600">{game.description ?? 'A provably fair game available to all verified players.'}</p>
      </div>
      <div className="flex gap-6 text-sm text-slate-500">
        <div>
          <p className="font-semibold text-slate-700">RTP</p>
          <p>{game.rtp.toFixed(2)}%</p>
        </div>
        {volatility && (
          <div>
            <p className="font-semibold text-slate-700">Volatility</p>
            <p className="uppercase">{volatility}</p>
          </div>
        )}
        {game.max_payout_cents && (
          <div>
            <p className="font-semibold text-slate-700">Max payout</p>
            <p>${(game.max_payout_cents / 100).toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  )
}

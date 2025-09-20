import type { GameSummary } from '../api/games-api'
import { Link } from 'react-router-dom'

interface GameCardProps {
  game: GameSummary
}

const gameIcons: Record<GameSummary['game_type'], string> = {
  slots: '🎰',
  roulette: '🎡',
  blackjack: '🃏',
  other: '🎮'
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => (
  <Link
    to={`/games/${game.slug}`}
    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md"
  >
    <span className="text-4xl">{gameIcons[game.game_type]}</span>
    <h3 className="mt-4 text-lg font-semibold text-slate-900">{game.name}</h3>
    <p className="text-sm text-slate-500">RTP {game.rtp.toFixed(2)}%</p>
    {!game.enabled && <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-600">Temporarily offline</p>}
  </Link>
)

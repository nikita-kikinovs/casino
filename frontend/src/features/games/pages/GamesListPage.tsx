import { GameCard } from '../components/GameCard'
import { useGames } from '../hooks/useGames'
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner'
import { EmptyState } from '@/components/feedback/EmptyState'
import { useFeatureFlags } from '@/hooks/useFeatureFlags'

export const GamesListPage = () => {
  const { data, isLoading, isError } = useGames()
  const flags = useFeatureFlags()
  const games = (data ?? []).filter((game) => {
    if (game.game_type === "slots" && !flags.enableSlots) return false
    if (game.game_type === "roulette" && !flags.enableRoulette) return false
    return true
  })

  if (isLoading && !data) {
    return <LoadingSpinner />
  }

  if (isError) {
    return <EmptyState title="Unable to load games" description="Please try again later." />
  }

  if (!games.length) {
    return <EmptyState title="No games enabled" description="Adjust feature flags or enable games from the admin console." />
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Available games</h1>
        <p className="text-sm text-slate-500">All games are backed by our internal RNG service and audited seed history.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  )
}

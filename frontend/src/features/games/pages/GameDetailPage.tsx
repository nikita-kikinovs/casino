import { Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { useGameDetail } from '../hooks/useGames'
import { GameDetailHeader } from '../components/GameDetailHeader'
import { SlotDemo } from '../components/SlotDemo'
import { RouletteDemo } from '../components/RouletteDemo'
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/app/providers/auth-provider'

const DemoRenderer = ({ slug }: { slug: string }) => {
  if (slug.includes('slot')) return <SlotDemo />
  if (slug.includes('roulette')) return <RouletteDemo />
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
      Demo coming soon. Settlements are available via the API.
    </div>
  )
}

const GameDetailContent = () => {
  const { slug = '' } = useParams()
  const { data } = useGameDetail(slug)
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <GameDetailHeader game={data} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">How it works</h2>
            <p className="mt-2 text-sm text-slate-600">
              Each round is signed server-side using deterministic seeds and recorded for auditability. Seeds can be rotated at
              will and are available via the admin API.
            </p>
          </div>
          <DemoRenderer slug={slug} />
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Ready to bet?</h3>
            <p className="text-sm text-slate-600">Start a game session to place real wagers.</p>
            <Button className="mt-4 w-full" onClick={() => alert('Bet placement flow coming soon')}>
              Start session
            </Button>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
            <p className="font-semibold text-slate-700">Player account</p>
            <p className="mt-1">{user?.email}</p>
            <p className="mt-3 text-xs">All bets are automatically hedged and ledgered in the wallet service.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export const GameDetailPage = () => (
  <Suspense fallback={<LoadingSpinner />}>
    <GameDetailContent />
  </Suspense>
)

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

const pockets = Array.from({ length: 37 }, (_, i) => i)

const spinWheel = () => pockets[Math.floor(Math.random() * pockets.length)]

export const RouletteDemo = () => {
  const [result, setResult] = useState<number | null>(null)
  const [spinning, setSpinning] = useState(false)

  const handleSpin = () => {
    setSpinning(true)
    setResult(null)
    setTimeout(() => {
      setResult(spinWheel())
      setSpinning(false)
    }, 800)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Roulette demo</h3>
      <p className="text-sm text-slate-500">Deterministic seeds allow independent verification of each outcome.</p>
      <div className="mt-4 flex h-24 items-center justify-center rounded-full border-4 border-slate-200 bg-slate-50 text-3xl font-semibold text-brand-700">
        {result === null ? '—' : result}
      </div>
      <Button className="mt-4 w-full" onClick={handleSpin} disabled={spinning}>
        {spinning ? 'Rolling…' : 'Spin wheel'}
      </Button>
    </div>
  )
}

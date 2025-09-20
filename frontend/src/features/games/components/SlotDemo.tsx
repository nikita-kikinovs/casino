import { useState } from 'react'
import { Button } from '@/components/ui/Button'
const symbols = ['🍒', '💎', '7️⃣', '🍋', '🔔']

const spinReels = () => Array.from({ length: 3 }, () => symbols[Math.floor(Math.random() * symbols.length)])

export const SlotDemo = () => {
  const [reels, setReels] = useState(() => spinReels())
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState('Hit spin to try your luck!')

  const handleSpin = () => {
    setSpinning(true)
    setResult('Spinning…')
    setTimeout(() => {
      const next = spinReels()
      setReels(next)
      const jackpot = next.every((symbol) => symbol === next[0])
      setResult(jackpot ? 'Jackpot! 🎉' : 'Better luck next time.')
      setSpinning(false)
    }, 600)
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Slot demo</h3>
      <p className="text-sm text-slate-500">Server-signed reels help ensure provable fairness.</p>
      <div className="mt-4 flex justify-center gap-3 text-4xl">
        {reels.map((symbol, index) => (
          <div key={index} className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100">
            {symbol}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-600">{result}</p>
      <Button className="mt-4 w-full" onClick={handleSpin} disabled={spinning}>
        {spinning ? 'Spinning…' : 'Spin demo'}
      </Button>
    </div>
  )
}

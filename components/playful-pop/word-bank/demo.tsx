import { useState } from "react"
import { WordBank } from "./WordBank"

const words = ["water", "I", "drink", "eat", "bread", "every", "day"]

export default function Demo() {
  const [v, setV] = useState([1, 2])
  return (
    <div className="font-pop flex w-full flex-col gap-6">
      <p className="text-2xl font-extrabold text-pop-ink">Write this in English</p>
      <div className="flex items-center gap-3">
        <span className="text-5xl">🦊</span>
        <span className="rounded-2xl border-2 border-pop-line px-4 py-3 text-lg font-semibold text-pop-ink">Bebo agua todos los días.</span>
      </div>
      <WordBank words={words} value={v} onChange={setV} />
    </div>
  )
}

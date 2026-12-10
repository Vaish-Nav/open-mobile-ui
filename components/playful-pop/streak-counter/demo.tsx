import { useEffect, useState } from "react"
import { StreakCounter } from "./StreakCounter"

const days = ["M", "T", "W", "T", "F", "S", "S"]

export default function Demo() {
  const [n, setN] = useState(11)
  useEffect(() => { const t = setTimeout(() => setN(12), 700); return () => clearTimeout(t) }, [])
  return (
    <div className="font-pop flex w-full flex-col items-center gap-5 text-center">
      <StreakCounter count={n} size="lg" />
      <p className="text-xl font-extrabold text-pop-ink">day streak!</p>
      <div className="flex w-full justify-between rounded-2xl border-2 border-pop-line p-4">
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <span className="text-xs font-bold text-pop-muted">{d}</span>
            <span className={`size-7 rounded-full ${i < 5 ? "bg-pop-orange" : "bg-pop-line"}`} />
          </div>
        ))}
      </div>
      <button onClick={() => setN(n + 1)} className="text-sm font-extrabold uppercase text-pop-blue">Add a day</button>
    </div>
  )
}

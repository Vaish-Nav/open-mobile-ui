# Streak Counter

StreakCounter — a flame and a number. When the count goes up the flame pops and the digits roll up into place.

<img src="preview.png" alt="Streak Counter preview" width="300">

## Files

- `StreakCounter.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i lucide-react motion
```

## Usage

```tsx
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
```

## Credit

Original component, MIT license.

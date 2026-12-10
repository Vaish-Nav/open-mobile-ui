# Xp Burst

XpBurst — "+10 XP" pops out of an element, floats up and fades, with an optional confetti burst from the same spot.

<img src="preview.png" alt="Xp Burst preview" width="300">

## Files

- `XpBurst.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i canvas-confetti motion
```

## Usage

```tsx
import { useEffect } from "react"
import { XpBurst } from "./XpBurst"
import { ChunkyButton } from "../chunky-button/ChunkyButton"

function AutoFire({ fire }: { fire: (n?: number) => void }) {
  useEffect(() => { const t = setTimeout(() => fire(15), 500); return () => clearTimeout(t) }, [fire])
  return null
}

export default function Demo() {
  return (
    <div className="flex w-full justify-center pt-24">
      <XpBurst>
        {(fire) => (
          <>
            <AutoFire fire={fire} />
            <ChunkyButton size="lg" variant="gold" onClick={() => fire(10)}>Claim XP</ChunkyButton>
          </>
        )}
      </XpBurst>
    </div>
  )
}
```

## Credit

Original component, MIT license.

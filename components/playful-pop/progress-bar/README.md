# Progress Bar

PopProgressBar — a thick rounded bar that springs forward, with a glossy highlight strip and an optional "N in a row" combo pop above it.

<img src="preview.png" alt="Progress Bar preview" width="300">

## Files

- `PopProgressBar.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { useState } from "react"
import { X } from "lucide-react"
import { PopProgressBar } from "./PopProgressBar"
import { ChunkyButton } from "../chunky-button/ChunkyButton"

export default function Demo() {
  const [step, setStep] = useState(4)
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex items-center gap-3">
        <X className="size-6 text-pop-muted" />
        <PopProgressBar value={step} max={10} combo={step >= 3 ? step - 1 : 0} />
      </div>
      <PopProgressBar value={65} tone="blue" />
      <PopProgressBar value={30} tone="purple" />
      <ChunkyButton block onClick={() => setStep((s) => (s >= 10 ? 1 : s + 1))}>Check</ChunkyButton>
    </div>
  )
}
```

## Credit

Original component, MIT license.

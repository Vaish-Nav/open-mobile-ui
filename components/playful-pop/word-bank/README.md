# Word Bank

WordBank — build a sentence by tapping word tiles. Tiles fly between the bank and the answer line with shared-layout animation; their slot stays behind as a grey placeholder so the bank never reflows.

<img src="preview.png" alt="Word Bank preview" width="300">

## Files

- `WordBank.tsx`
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
```

## Credit

Original component, MIT license.

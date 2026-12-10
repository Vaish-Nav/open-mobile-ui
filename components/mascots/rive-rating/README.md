# Rive Rating

RiveRating — an interactive Rive star rating (rive-react example file, MIT). Rive animations are designed in the Rive editor and driven by state machines.

<img src="preview.png" alt="Rive Rating preview" width="300">

## Files

- `RiveRating.tsx`
- `demo.tsx`
- `rating.riv`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @rive-app/react-canvas
```

## Usage

```tsx
import { useState } from "react"
import { RiveRating } from "./RiveRating"

export default function Demo() {
  const [r, setR] = useState<number | null>(null)
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <p className="text-xl font-semibold">How was this lesson?</p>
      <RiveRating onRate={setR} />
      <p className="text-sm text-neutral-500">{r ? `You rated it ${r} / 5` : "Tap a star"}</p>
    </div>
  )
}
```

Plays `rating.riv` from the [rive-react](https://github.com/rive-app/rive-react) examples (MIT). Make your own `.riv` in the Rive editor or with the Rive CLI.

## Credit

Original component, MIT license.

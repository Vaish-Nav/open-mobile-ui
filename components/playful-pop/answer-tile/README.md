# Answer Tile

AnswerTile — a multiple-choice tile with idle, selected, correct and wrong states. Wrong answers wiggle; correct ones pop.

<img src="preview.png" alt="Answer Tile preview" width="300">

## Files

- `AnswerTile.tsx`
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
import { AnswerTile, type AnswerState } from "./AnswerTile"

const options = ["la manzana", "el pan", "la leche", "el agua"]
const answer = 0

export default function Demo() {
  const [picked, setPicked] = useState<number | null>(1)
  const [checked, setChecked] = useState(true)
  const stateOf = (i: number): AnswerState => {
    if (!checked) return picked === i ? "selected" : "idle"
    if (i === answer) return "correct"
    if (i === picked) return "wrong"
    return "disabled"
  }
  return (
    <div className="font-pop flex w-full flex-col gap-3">
      <p className="mb-2 text-2xl font-extrabold text-pop-ink">Which one is “the apple”?</p>
      {options.map((o, i) => (
        <AnswerTile key={o} shortcut={i + 1} state={stateOf(i)} onClick={() => { setChecked(false); setPicked(i) }}>{o}</AnswerTile>
      ))}
      <button className="mt-2 text-sm font-extrabold uppercase text-pop-blue" onClick={() => setChecked(true)}>Check</button>
    </div>
  )
}
```

## Credit

Original component, MIT license.

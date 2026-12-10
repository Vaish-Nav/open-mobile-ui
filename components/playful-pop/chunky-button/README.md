# Chunky Button

ChunkyButton — a tactile 3D button that sinks when pressed. Variant pattern adapted from sanidhyy/duolingo-clone (MIT); rewritten with motion and our own palette.

<img src="preview.png" alt="Chunky Button preview" width="300">

## Files

- `ChunkyButton.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i class-variance-authority motion
```

## Usage

```tsx
import { Lock, Star } from "lucide-react"
import { ChunkyButton } from "./ChunkyButton"

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-3">
      <ChunkyButton block size="lg">Continue</ChunkyButton>
      <ChunkyButton block variant="secondary">Practice</ChunkyButton>
      <ChunkyButton block variant="outline">Use keyboard</ChunkyButton>
      <div className="grid grid-cols-2 gap-3">
        <ChunkyButton variant="super"><Star className="size-4" /> Super</ChunkyButton>
        <ChunkyButton variant="gold">Claim</ChunkyButton>
        <ChunkyButton variant="danger">Quit</ChunkyButton>
        <ChunkyButton variant="locked" disabled><Lock className="size-4" /> Locked</ChunkyButton>
      </div>
    </div>
  )
}
```

Variant pattern adapted from [sanidhyy/duolingo-clone](https://github.com/sanidhyy/duolingo-clone) (MIT), rewritten with motion and our own palette.

## Credit

Original component, MIT license.

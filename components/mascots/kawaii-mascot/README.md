# Kawaii Mascot

KawaiiMascot — a cute character (from react-kawaii, MIT) that reacts with a mood and a little bounce whenever its mood changes.

<img src="preview.png" alt="Kawaii Mascot preview" width="300">

## Files

- `KawaiiMascot.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion react-kawaii
```

## Usage

```tsx
import { useState } from "react"
import { KawaiiMascot, type MascotMood } from "./KawaiiMascot"

const moods: MascotMood[] = ["happy", "excited", "lovestruck", "shocked", "sad", "ko"]

export default function Demo() {
  const [mood, setMood] = useState<MascotMood>("excited")
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <KawaiiMascot mood={mood} size={180} />
      <div className="grid w-full grid-cols-3 gap-2">
        {moods.map((m) => (
          <button key={m} onClick={() => setMood(m)} className={`rounded-xl py-2 text-sm font-semibold capitalize ${m === mood ? "bg-pink-400 text-white" : "bg-neutral-100"}`}>{m}</button>
        ))}
      </div>
      <div className="flex gap-4">
        <KawaiiMascot character="ghost" mood="blissful" size={70} color="#E0E4E8" />
        <KawaiiMascot character="planet" mood="happy" size={70} color="#FCCB7E" />
        <KawaiiMascot character="iceCream" mood="lovestruck" size={70} color="#A6E191" />
      </div>
    </div>
  )
}
```

Characters from [react-kawaii](https://github.com/elizabetdev/react-kawaii) (MIT).

## Credit

Original component, MIT license.

# Lesson Complete

LessonComplete — the end-of-lesson screen: a bouncing title and stat cards that drop in one by one and count up.

<img src="preview.png" alt="Lesson Complete preview" width="300">

## Files

- `LessonComplete.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i lucide-react motion
```

## Usage

```tsx
import { motion } from "motion/react"
import { LessonComplete } from "./LessonComplete"
import { ChunkyButton } from "../chunky-button/ChunkyButton"

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-8">
      <LessonComplete
        hero={
          <motion.div
            className="text-8xl"
            animate={{ y: [0, -14, 0], rotate: [0, -6, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            🏆
          </motion.div>
        }
      />
      <ChunkyButton block size="lg">Claim XP</ChunkyButton>
    </div>
  )
}
```

## Credit

Original component, MIT license.

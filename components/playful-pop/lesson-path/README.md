# Lesson Path

LessonPath — a winding path of round lesson nodes. The current node bobs and shows a "START" bubble; completed nodes are golden, future ones are locked.

<img src="preview.png" alt="Lesson Path preview" width="300">

## Files

- `LessonPath.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i lucide-react motion
```

## Usage

```tsx
import { LessonPath } from "./LessonPath"

export default function Demo() {
  return (
    <div className="w-full">
      <div className="font-pop mb-4 rounded-2xl border-b-4 border-pop-green-dark bg-pop-green p-4 text-white">
        <p className="text-xs font-extrabold uppercase opacity-80">Section 1, Unit 2</p>
        <p className="text-lg font-extrabold">Order food and drinks</p>
      </div>
      <LessonPath
        nodes={[
          { id: "1", state: "done" },
          { id: "2", state: "done" },
          { id: "3", state: "current" },
          { id: "4", state: "locked" },
          { id: "5", state: "locked" },
          { id: "6", state: "locked", kind: "crown" },
        ]}
      />
    </div>
  )
}
```

## Credit

Original component, MIT license.

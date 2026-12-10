# Text Effect

Text Effect from Motion Primitives.

<img src="preview.png" alt="Text Effect preview" width="300">

## Files

- `demo.tsx`
- `text-effect.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { TextEffect } from "./text-effect";

export default function Demo() {
  return (
    <div className="flex flex-col gap-4 text-center">
      <TextEffect per="char" preset="fade-in-blur" className="text-3xl font-bold">Welcome back!</TextEffect>
      <TextEffect per="word" preset="slide" delay={0.6} className="text-neutral-500">Your streak is safe for today.</TextEffect>
    </div>
  );
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

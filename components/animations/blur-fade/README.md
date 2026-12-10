# Blur Fade

Blur Fade from Magic UI.

<img src="preview.png" alt="Blur Fade preview" width="300">

## Files

- `blur-fade.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { BlurFade } from "./blur-fade";

const items = ["Greetings", "Food & drink", "Travel", "Family", "Work"];

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-3">
      {items.map((t, i) => (
        <BlurFade key={t} delay={0.15 + i * 0.1} inView>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 font-medium shadow-sm">{t}</div>
        </BlurFade>
      ))}
    </div>
  );
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

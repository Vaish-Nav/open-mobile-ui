# Marquee

Marquee from Magic UI.

<img src="preview.png" alt="Marquee preview" width="300">

## Files

- `demo.tsx`
- `marquee.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { Marquee } from "./marquee";

const words = ["Hola", "Bonjour", "Ciao", "Hallo", "Namaste", "Olá", "Konnichiwa", "Salaam"];

export default function Demo() {
  return (
    <div className="w-full overflow-hidden">
      <Marquee pauseOnHover>
        {words.map((w) => <span key={w} className="rounded-full bg-neutral-900 px-4 py-2 text-white">{w}</span>)}
      </Marquee>
      <Marquee reverse>
        {words.map((w) => <span key={w} className="rounded-full border px-4 py-2">{w}</span>)}
      </Marquee>
    </div>
  );
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

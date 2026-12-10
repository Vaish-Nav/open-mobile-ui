# Number Ticker

Number Ticker from Magic UI.

<img src="preview.png" alt="Number Ticker preview" width="300">

## Files

- `demo.tsx`
- `number-ticker.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { NumberTicker } from "./number-ticker";

export default function Demo() {
  return (
    <div className="text-center">
      <NumberTicker value={12480} className="text-6xl font-bold tracking-tight" />
      <p className="mt-2 text-sm text-neutral-500">total XP earned</p>
    </div>
  );
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

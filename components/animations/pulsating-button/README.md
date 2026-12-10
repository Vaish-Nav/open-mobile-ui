# Pulsating Button

Pulsating Button from Magic UI.

<img src="preview.png" alt="Pulsating Button preview" width="300">

## Files

- `demo.tsx`
- `pulsating-button.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { PulsatingButton } from "./pulsating-button";

export default function Demo() {
  return <PulsatingButton className="px-8 py-3 text-lg">Start now</PulsatingButton>;
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

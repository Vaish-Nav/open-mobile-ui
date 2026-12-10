# Ripple Button

Ripple Button from Magic UI.

<img src="preview.png" alt="Ripple Button preview" width="300">

## Files

- `demo.tsx`
- `ripple-button.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { RippleButton } from "./ripple-button";

export default function Demo() {
  return <RippleButton rippleColor="#a855f7" className="px-8 py-3 text-lg">Tap me</RippleButton>;
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

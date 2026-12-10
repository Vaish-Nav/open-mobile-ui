# Shimmer Button

Shimmer Button from Magic UI.

<img src="preview.png" alt="Shimmer Button preview" width="300">

## Files

- `demo.tsx`
- `shimmer-button.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { ShimmerButton } from "./shimmer-button";

export default function Demo() {
  return <ShimmerButton className="w-full text-lg font-semibold">Unlock Pro</ShimmerButton>;
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

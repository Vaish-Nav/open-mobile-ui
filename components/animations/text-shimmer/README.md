# Text Shimmer

Text Shimmer from Motion Primitives.

<img src="preview.png" alt="Text Shimmer preview" width="300">

## Files

- `demo.tsx`
- `text-shimmer.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { TextShimmer } from "./text-shimmer";

export default function Demo() {
  return <TextShimmer className="text-xl font-medium" duration={1.4}>Generating your lesson…</TextShimmer>;
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

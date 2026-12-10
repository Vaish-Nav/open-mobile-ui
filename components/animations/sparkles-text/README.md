# Sparkles Text

Sparkles Text from Magic UI.

<img src="preview.png" alt="Sparkles Text preview" width="300">

## Files

- `demo.tsx`
- `sparkles-text.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { SparklesText } from "./sparkles-text";

export default function Demo() {
  return <SparklesText className="text-5xl">Perfect!</SparklesText>;
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

# Rating

Rating from Liquid Glass Component Library.

<img src="preview.png" alt="Rating preview" width="300">

## Files

- `LiquidGlassRating.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion lucide-react
```

## Usage

```tsx
import { useState } from "react";
import { LiquidGlassRating } from "./LiquidGlassRating";

export default function Demo() {
  const [v, setV] = useState(4);
  return <LiquidGlassRating value={v} onChange={setV} size="lg" showValue />;
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

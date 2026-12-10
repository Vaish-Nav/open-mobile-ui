# Animated Circular Progress Bar

Animated Circular Progress Bar from Magic UI.

<img src="preview.png" alt="Animated Circular Progress Bar preview" width="300">

## Files

- `animated-circular-progress-bar.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { useEffect, useState } from "react";
import { AnimatedCircularProgressBar } from "./animated-circular-progress-bar";

export default function Demo() {
  const [v, setV] = useState(0);
  useEffect(() => { const t = setTimeout(() => setV(72), 300); return () => clearTimeout(t); }, []);
  return <AnimatedCircularProgressBar value={v} gaugePrimaryColor="#16a34a" gaugeSecondaryColor="rgba(0,0,0,0.08)" />;
}
```

## Credit

From [Magic UI](https://github.com/magicuidesign/magicui) by Magic UI, MIT license.

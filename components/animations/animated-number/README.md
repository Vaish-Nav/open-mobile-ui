# Animated Number

Animated Number from Motion Primitives.

<img src="preview.png" alt="Animated Number preview" width="300">

## Files

- `animated-number.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { useEffect, useState } from "react";
import { AnimatedNumber } from "./animated-number";

export default function Demo() {
  const [v, setV] = useState(0);
  useEffect(() => { setV(2860); const t = setInterval(() => setV((x) => x + 120), 1800); return () => clearInterval(t); }, []);
  return <AnimatedNumber value={v} className="text-6xl font-semibold tabular-nums" springOptions={{ bounce: 0, duration: 1500 }} />;
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

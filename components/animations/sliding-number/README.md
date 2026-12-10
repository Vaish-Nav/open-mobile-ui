# Sliding Number

Sliding Number from Motion Primitives.

<img src="preview.png" alt="Sliding Number preview" width="300">

## Files

- `demo.tsx`
- `sliding-number.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion react-use-measure
```

## Usage

```tsx
import { useEffect, useState } from "react";
import { SlidingNumber } from "./sliding-number";

export default function Demo() {
  const [v, setV] = useState(7);
  useEffect(() => { const t = setInterval(() => setV((x) => (x + 1) % 100), 1200); return () => clearInterval(t); }, []);
  return (
    <div className="flex items-center gap-2 text-6xl font-bold tabular-nums">
      <SlidingNumber value={v} padStart /> <span className="text-2xl text-neutral-400">days</span>
    </div>
  );
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

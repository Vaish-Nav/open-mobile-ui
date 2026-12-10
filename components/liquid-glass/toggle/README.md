# Toggle

Toggle from Liquid Glass Component Library.

<img src="preview.png" alt="Toggle preview" width="300">

## Files

- `LiquidGlassToggle.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion
```

## Usage

```tsx
import { useState } from "react";
import { LiquidGlassToggle } from "./LiquidGlassToggle";

export default function Demo() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="flex w-full flex-col gap-5">
      <LiquidGlassToggle checked={a} onChange={setA} label="Sound effects" description="Play sounds on answers" size="lg" />
      <LiquidGlassToggle checked={b} onChange={setB} label="Fluid mode" variant="fluid" size="lg" />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

# Progress

Progress from Liquid Glass Component Library.

<img src="preview.png" alt="Progress preview" width="300">

## Files

- `LiquidGlassProgress.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion
```

## Usage

```tsx
import { LiquidGlassProgress } from "./LiquidGlassProgress";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <LiquidGlassProgress value={72} variant="gradient" size="lg" showValue />
      <LiquidGlassProgress value={4} max={7} variant="segmented" size="md" />
      <LiquidGlassProgress value={40} size="sm" animated />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

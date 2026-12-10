# Sheet

Sheet from Liquid Glass Component Library.

<img src="preview.png" alt="Sheet preview" width="300">

## Files

- `LiquidGlassSheet.tsx`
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
import { LiquidGlassSheet } from "./LiquidGlassSheet";

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative min-h-[480px]">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setOpen(true)}>Open sheet</button>
      <LiquidGlassSheet isOpen={open} onClose={() => setOpen(false)} title="Share progress" variant="detached">
        <p className="text-sm text-white/80">Send your 12-day streak to friends and keep each other going.</p>
      </LiquidGlassSheet>
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

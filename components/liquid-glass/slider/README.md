# Slider

Slider from Liquid Glass Component Library.

<img src="preview.png" alt="Slider preview" width="300">

## Files

- `LiquidGlassSlider.tsx`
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
import { LiquidGlassSlider } from "./LiquidGlassSlider";

export default function Demo() {
  const [v, setV] = useState(60);
  return <div className="w-full"><LiquidGlassSlider label="Volume" value={v} onChange={setV} showValue /></div>;
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

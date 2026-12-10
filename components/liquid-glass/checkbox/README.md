# Checkbox

Checkbox from Liquid Glass Component Library.

<img src="preview.png" alt="Checkbox preview" width="300">

## Files

- `LiquidGlassCheckbox.tsx`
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
import { LiquidGlassCheckbox } from "./LiquidGlassCheckbox";

export default function Demo() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <LiquidGlassCheckbox checked={a} onChange={setA} label="Remind me at 8 pm" size="lg" />
      <LiquidGlassCheckbox checked={b} onChange={setB} label="Weekly progress email" size="lg" />
      <LiquidGlassCheckbox indeterminate label="Some lessons downloaded" size="lg" />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

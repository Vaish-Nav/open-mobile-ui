# Stepper

Stepper from Liquid Glass Component Library.

<img src="preview.png" alt="Stepper preview" width="300">

## Files

- `MobileStepper.tsx`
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
import { MobileStepper } from "./MobileStepper";

export default function Demo() {
  const [v, setV] = useState(3);
  return <MobileStepper label="Daily goal" value={v} onChange={setV} min={1} max={10} size="lg" />;
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

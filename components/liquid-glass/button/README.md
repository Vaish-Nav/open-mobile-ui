# Button

Button from Liquid Glass Component Library.

<img src="preview.png" alt="Button preview" width="300">

## Files

- `LiquidGlassButton.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion
```

## Usage

```tsx
import { ArrowRight, Heart } from "lucide-react";
import { LiquidGlassButton } from "./LiquidGlassButton";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-3">
      <LiquidGlassButton variant="primary" size="lg" fullWidth icon={<ArrowRight size={18} />} iconPosition="right">Continue</LiquidGlassButton>
      <LiquidGlassButton variant="secondary" size="lg" fullWidth icon={<Heart size={18} />}>Save for later</LiquidGlassButton>
      <LiquidGlassButton variant="ghost" fullWidth>Skip</LiquidGlassButton>
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

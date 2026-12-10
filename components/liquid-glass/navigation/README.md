# Navigation

Navigation from Liquid Glass Component Library.

<img src="preview.png" alt="Navigation preview" width="300">

## Files

- `LiquidGlassNavigation.tsx`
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
import { Home, Search, User } from "lucide-react";
import { LiquidGlassNavigation } from "./LiquidGlassNavigation";

export default function Demo() {
  const [active, setActive] = useState("Home");
  const items = [
    { label: "Home", icon: <Home size={16} /> },
    { label: "Search", icon: <Search size={16} /> },
    { label: "Me", icon: <User size={16} /> },
  ].map((i) => ({ ...i, active: active === i.label, onClick: () => setActive(i.label) }));
  return <div className="w-full"><LiquidGlassNavigation items={items} /></div>;
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

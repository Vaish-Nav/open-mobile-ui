# Search Bar

Search Bar from Liquid Glass Component Library.

<img src="preview.png" alt="Search Bar preview" width="300">

## Files

- `MobileSearchBar.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion lucide-react
```

## Usage

```tsx
import { MobileSearchBar } from "./MobileSearchBar";

export default function Demo() {
  return <MobileSearchBar placeholder="Search lessons, friends…" showCancelButton />;
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

# Snackbar

Snackbar from Liquid Glass Component Library.

<img src="preview.png" alt="Snackbar preview" width="300">

## Files

- `MobileSnackbar.tsx`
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
import { MobileSnackbar } from "./MobileSnackbar";

export default function Demo() {
  const [n, setN] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setN(n + 1)}>Show snackbar</button>
      <MobileSnackbar key={n} message="Lesson saved for offline" variant="success" duration={600000} action={{ label: "Undo", onClick: () => {} }} />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

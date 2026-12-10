# Bottom Nav

Bottom Nav from 1st-Pouf.

<img src="preview.png" alt="Bottom Nav preview" width="300">

## Files

- `BottomNav.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @radix-ui/react-dialog clsx
```

## Usage

```tsx
import { BottomNav } from "./BottomNav";

const primary = [
  { href: "/", label: "Home", icon: "overview", tone: "pink" },
  { href: "/stats", label: "Stats", icon: "chart", tone: "blue" },
  { href: "/alerts", label: "Alerts", icon: "alerts", tone: "yellow" },
] as const;

export default function Demo() {
  return (
    <div className="min-h-[560px]">
      <p className="text-center text-sm opacity-70">Bottom navigation sits at the bottom of the screen.</p>
      <BottomNav
        currentPath="/"
        primary={[...primary]}
        groups={[{ title: "More", items: [{ href: "/settings", label: "Settings", icon: "settings", tone: "mint" }] }]}
      />
    </div>
  );
}
```

## Credit

From [1st-Pouf](https://github.com/moji2002/1st-pouf) by Mojtaba Beheshti, MIT license.

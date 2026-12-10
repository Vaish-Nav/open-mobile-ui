# Konsta Tabbar

TabBarScreen — bottom tab bar with Konsta UI (MIT). iOS look by default.

<img src="preview.png" alt="Konsta Tabbar preview" width="300">

## Files

- `TabBarScreen.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i konsta lucide-react
```

## Usage

```tsx
import { TabBarScreen } from "./TabBarScreen"

export default function Demo() {
  return <TabBarScreen />
}
```

Built on [Konsta UI](https://github.com/konstaui/konsta) (MIT). Add `@import "konsta/react/theme.css";` to your Tailwind CSS.

## Credit

Original component, MIT license.

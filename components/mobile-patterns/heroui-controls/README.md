# HeroUI Controls

Preferences — a mobile preferences panel from HeroUI v3 (Apache-2.0) controls: switch, slider, progress bar and a segmented toggle group.

<img src="preview.png" alt="HeroUI Controls preview" width="300">

## Files

- `Preferences.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @heroui/react
```

## Usage

```tsx
import { Preferences } from "./Preferences"

export default function Demo() {
  return <Preferences />
}
```

Built on [HeroUI v3](https://github.com/heroui-inc/heroui) (Apache-2.0). Add `@import "@heroui/styles";` to your Tailwind CSS.

## Credit

Original component, MIT license.

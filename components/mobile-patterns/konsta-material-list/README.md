# Konsta Material List

Konsta Material List from Open Mobile UI (original).

<img src="preview.png" alt="Konsta Material List preview" width="300">

## Files

- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { SettingsScreen } from "../konsta-ios-settings/SettingsScreen"

// Same screen, Material Design 3 look: Konsta switches platform styling by theme.
export default function Demo() {
  return <SettingsScreen theme="material" />
}
```

Built on [Konsta UI](https://github.com/konstaui/konsta) (MIT). Reuses `../konsta-ios-settings/SettingsScreen` with `theme="material"`.

## Credit

Original component, MIT license.

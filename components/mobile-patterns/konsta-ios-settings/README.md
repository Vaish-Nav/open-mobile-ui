# Konsta Ios Settings

SettingsScreen — a native-feeling settings page built with Konsta UI (MIT). Pass theme="ios" or theme="material"; Konsta renders the right platform look.

<img src="preview.png" alt="Konsta Ios Settings preview" width="300">

## Files

- `SettingsScreen.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i konsta lucide-react
```

## Usage

```tsx
import { SettingsScreen } from "./SettingsScreen"

export default function Demo() {
  return <SettingsScreen theme="ios" />
}
```

Built on [Konsta UI](https://github.com/konstaui/konsta) (MIT). Add `@import "konsta/react/theme.css";` to your Tailwind CSS.

## Credit

Original component, MIT license.

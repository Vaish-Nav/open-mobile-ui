# Rive Avatar

RiveAvatar — an animated character from a .riv file (rive-react example, MIT). Swap the .riv and artboard for your own mascot made in the Rive editor or CLI.

<img src="preview.png" alt="Rive Avatar preview" width="300">

## Files

- `RiveAvatar.tsx`
- `avatars.riv`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @rive-app/react-canvas
```

## Usage

```tsx
import { RiveAvatar } from "./RiveAvatar"

export default function Demo() {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <RiveAvatar />
      <div className="flex gap-2">
        <RiveAvatar artboard="Avatar 1" className="size-24" />
        <RiveAvatar artboard="Avatar 2" className="size-24" />
      </div>
    </div>
  )
}
```

Plays `avatars.riv` from the [rive-react](https://github.com/rive-app/rive-react) examples (MIT).

## Credit

Original component, MIT license.

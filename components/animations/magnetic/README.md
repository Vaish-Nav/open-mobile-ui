# Magnetic

Magnetic from Motion Primitives.

<img src="preview.png" alt="Magnetic preview" width="300">

## Files

- `demo.tsx`
- `magnetic.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { Magnetic } from "./magnetic";

export default function Demo() {
  return (
    <Magnetic intensity={0.4} range={140}>
      <button className="rounded-full bg-neutral-900 px-8 py-4 text-lg font-semibold text-white">Hover me</button>
    </Magnetic>
  );
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

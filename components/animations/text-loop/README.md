# Text Loop

Text Loop from Motion Primitives.

<img src="preview.png" alt="Text Loop preview" width="300">

## Files

- `demo.tsx`
- `text-loop.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { TextLoop } from "./text-loop";

export default function Demo() {
  return (
    <div className="text-3xl font-semibold">
      Learn{" "}
      <TextLoop className="text-violet-600" interval={1.6}>
        <span>Spanish</span>
        <span>French</span>
        <span>Japanese</span>
        <span>Hindi</span>
      </TextLoop>
    </div>
  );
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

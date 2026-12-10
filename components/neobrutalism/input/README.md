# Input

Input from neobrutalism-components.

<img src="preview.png" alt="Input preview" width="300">

## Files

- `demo.tsx`
- `input.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { Input } from "./input";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Input placeholder="Your name" />
      <Input type="email" placeholder="Email address" />
    </div>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

# Progress

Progress from neobrutalism-components.

<img src="preview.png" alt="Progress preview" width="300">

## Files

- `demo.tsx`
- `progress.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @base-ui/react
```

## Usage

```tsx
import { Progress } from "./progress";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Progress value={66} />
      <Progress value={30} />
    </div>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

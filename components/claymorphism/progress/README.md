# Progress

Progress from 1st-Pouf.

<img src="preview.png" alt="Progress preview" width="300">

## Files

- `demo.tsx`
- `progress.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @radix-ui/react-progress clsx framer-motion
```

## Usage

```tsx
import { Progress } from "./progress";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Progress value={70} tone="mint" label="Daily goal" />
      <Progress value={35} tone="pink" label="Unit 3" />
      <Progress value={90} tone="yellow" label="Storage" />
    </div>
  );
}
```

## Credit

From [1st-Pouf](https://github.com/moji2002/1st-pouf) by Mojtaba Beheshti, MIT license.

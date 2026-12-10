# Button

Button from 1st-Pouf.

<img src="preview.png" alt="Button preview" width="300">

## Files

- `Button.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i class-variance-authority
```

## Usage

```tsx
import { Button, IconButton } from "./Button";
import { Icon } from "../_shared/pouf/Icon";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Button tone="pink" size="lg" block>Start lesson</Button>
      <Button tone="mint" block>Practice again</Button>
      <Button tone="yellow" variant="quiet" block>Maybe later</Button>
      <div className="flex gap-3">
        <IconButton icon={<Icon name="heart" />} label="Like" tone="pink" />
        <IconButton icon={<Icon name="comment" />} label="Comment" tone="blue" />
        <IconButton icon={<Icon name="play" />} label="Play" tone="mint" />
      </div>
    </div>
  );
}
```

## Credit

From [1st-Pouf](https://github.com/moji2002/1st-pouf) by Mojtaba Beheshti, MIT license.

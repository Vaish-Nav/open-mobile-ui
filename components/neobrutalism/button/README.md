# Button

Button from neobrutalism-components.

<img src="preview.png" alt="Button preview" width="300">

## Files

- `button.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @base-ui/react class-variance-authority
```

## Usage

```tsx
import { Button } from "./button";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Button size="lg">Get started</Button>
      <Button variant="neutral" size="lg">Browse courses</Button>
      <Button variant="reverse" size="lg">Invite a friend</Button>
    </div>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

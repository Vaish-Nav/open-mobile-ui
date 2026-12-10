# Switch

Switch from neobrutalism-components.

<img src="preview.png" alt="Switch preview" width="300">

## Files

- `demo.tsx`
- `switch.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @base-ui/react
```

## Usage

```tsx
import { Switch } from "./switch";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <label className="flex items-center justify-between font-heading">Reminders <Switch defaultChecked /></label>
      <label className="flex items-center justify-between font-heading">Sound effects <Switch /></label>
      <label className="flex items-center justify-between font-heading">Dark mode <Switch defaultChecked /></label>
    </div>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

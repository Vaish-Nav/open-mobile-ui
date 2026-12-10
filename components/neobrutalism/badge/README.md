# Badge

Badge from neobrutalism-components.

<img src="preview.png" alt="Badge preview" width="300">

## Files

- `badge.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @base-ui/react class-variance-authority
```

## Usage

```tsx
import { Badge } from "./badge";

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>New</Badge>
      <Badge variant="neutral">Beta</Badge>
      <Badge>12-day streak</Badge>
      <Badge variant="neutral">Pro</Badge>
    </div>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

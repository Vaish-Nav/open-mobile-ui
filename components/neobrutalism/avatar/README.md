# Avatar

Avatar from neobrutalism-components.

<img src="preview.png" alt="Avatar preview" width="300">

## Files

- `avatar.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @base-ui/react
```

## Usage

```tsx
import { Avatar, AvatarFallback, AvatarGroup } from "./avatar";

export default function Demo() {
  return (
    <AvatarGroup>
      {["AK", "MS", "RV", "JP"].map((n) => (
        <Avatar key={n}><AvatarFallback>{n}</AvatarFallback></Avatar>
      ))}
    </AvatarGroup>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

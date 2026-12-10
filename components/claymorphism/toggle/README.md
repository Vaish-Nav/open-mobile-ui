# Toggle

Toggle from 1st-Pouf.

<img src="preview.png" alt="Toggle preview" width="300">

## Files

- `demo.tsx`
- `toggle.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @radix-ui/react-toggle-group clsx
```

## Usage

```tsx
import { useState } from "react";
import { ToggleGroup } from "./toggle";

export default function Demo() {
  const [v, setV] = useState<string[]>(["sun"]);
  return (
    <ToggleGroup
      label="Weather"
      value={v}
      onChange={setV}
      tone="blue"
      options={[{ value: "sun", label: "Sun", icon: "sun" }, { value: "cloud", label: "Cloud", icon: "cloud" }, { value: "drop", label: "Rain", icon: "drop" }]}
    />
  );
}
```

## Credit

From [1st-Pouf](https://github.com/moji2002/1st-pouf) by Mojtaba Beheshti, MIT license.

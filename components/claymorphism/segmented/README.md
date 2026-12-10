# Segmented

Segmented from 1st-Pouf.

<img src="preview.png" alt="Segmented preview" width="300">

## Files

- `Segmented.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i clsx
```

## Usage

```tsx
import { useState } from "react";
import { Segmented } from "./Segmented";

export default function Demo() {
  const [v, setV] = useState<"day" | "week" | "month">("week");
  return (
    <Segmented
      label="Range"
      value={v}
      onChange={setV}
      options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]}
    />
  );
}
```

## Credit

From [1st-Pouf](https://github.com/moji2002/1st-pouf) by Mojtaba Beheshti, MIT license.

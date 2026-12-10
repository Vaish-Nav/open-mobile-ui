# Number Input

Number Input from 1st-Pouf.

<img src="preview.png" alt="Number Input preview" width="300">

## Files

- `NumberInput.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i class-variance-authority
```

## Usage

```tsx
import { useState } from "react";
import { NumberInput } from "./NumberInput";

export default function Demo() {
  const [v, setV] = useState("2");
  return <NumberInput label="Cups of water" value={v} onChange={setV} min={0} max={12} step={1} />;
}
```

## Credit

From [1st-Pouf](https://github.com/moji2002/1st-pouf) by Mojtaba Beheshti, MIT license.

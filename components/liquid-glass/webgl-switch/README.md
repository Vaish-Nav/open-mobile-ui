# WebGL Switch

Behaviour (role, keyboard, the hidden input a form reads) comes from UI SDK's switch. Needs @ui-sdk/core and @ui-sdk/react.

<img src="preview.png" alt="WebGL Switch preview" width="300">

## Files

- `Switch.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @ui-sdk/react
```

## Usage

```tsx
import { useState } from 'react'

import { Switch } from '../webgl-switch/Switch'

export default function Demo() {
  const [on, setOn] = useState(true)
  return <Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />
}
```

## Credit

From [Liquid Glass UI (WebGL)](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen, MIT license.

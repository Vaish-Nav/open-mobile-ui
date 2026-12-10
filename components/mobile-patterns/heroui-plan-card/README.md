# HeroUI Plan Card

PlanCard — a subscription card for mobile paywalls, built from HeroUI v3 (Apache-2.0).

<img src="preview.png" alt="HeroUI Plan Card preview" width="300">

## Files

- `PlanCard.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @heroui/react lucide-react
```

## Usage

```tsx
import { PlanCard } from "./PlanCard"

export default function Demo() {
  return <PlanCard name="Super" price="$6.99" badge="Most popular" features={["Unlimited hearts", "No ads", "Personal practice", "Offline lessons"]} />
}
```

Built on [HeroUI v3](https://github.com/heroui-inc/heroui) (Apache-2.0). Add `@import "@heroui/styles";` to your Tailwind CSS.

## Credit

Original component, MIT license.

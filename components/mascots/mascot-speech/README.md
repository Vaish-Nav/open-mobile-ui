# Mascot Speech

MascotSpeech — a mascot that "says" a line in a speech bubble, typing it out word by word. Good for lesson prompts and onboarding.

<img src="preview.png" alt="Mascot Speech preview" width="300">

## Files

- `MascotSpeech.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { MascotSpeech } from "./MascotSpeech"
import { KawaiiMascot } from "../kawaii-mascot/KawaiiMascot"

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-6">
      <MascotSpeech mascot={<KawaiiMascot character="cat" mood="excited" size={96} />} text="Hi! Ready for today's 5-minute lesson?" />
      <MascotSpeech side="right" mascot={<KawaiiMascot character="ghost" mood="blissful" size={80} color="#E0E4E8" />} text="Let's keep your streak going!" />
    </div>
  )
}
```

Uses the `kawaii-mascot` component for the character in the demo.

## Credit

Original component, MIT license.

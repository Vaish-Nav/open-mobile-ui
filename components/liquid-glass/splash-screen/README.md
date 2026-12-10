# Splash Screen

Splash Screen from Liquid Glass Component Library.

<img src="preview.png" alt="Splash Screen preview" width="300">

## Files

- `MobileSplashScreen.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion
```

## Usage

```tsx
import { useState } from "react";
import { Sparkles, Flame, Trophy } from "lucide-react";
import { MobileSplashScreen } from "./MobileSplashScreen";

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative min-h-[560px]">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setOpen(true)}>Replay onboarding</button>
      <MobileSplashScreen
        isOpen={open}
        onClose={() => setOpen(false)}
        slides={[
          { id: "1", title: "Learn in 5 minutes", subtitle: "Bite-sized lessons that fit any day.", icon: <Sparkles size={40} />, gradient: "from-sky-500 to-indigo-500" },
          { id: "2", title: "Build a streak", subtitle: "Practice daily and watch it grow.", icon: <Flame size={40} />, gradient: "from-orange-500 to-rose-500" },
          { id: "3", title: "Climb the league", subtitle: "Compete with friends every week.", icon: <Trophy size={40} />, gradient: "from-emerald-500 to-teal-500" },
        ]}
      />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

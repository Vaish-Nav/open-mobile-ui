# Transition Panel

Transition Panel from Motion Primitives.

<img src="preview.png" alt="Transition Panel preview" width="300">

## Files

- `demo.tsx`
- `transition-panel.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion
```

## Usage

```tsx
import { useState } from "react";
import { TransitionPanel } from "./transition-panel";

const steps = [
  { t: "Pick a language", d: "Over 40 to choose from." },
  { t: "Set a daily goal", d: "5, 10 or 20 minutes a day." },
  { t: "Start learning", d: "Your first lesson takes 3 minutes." },
];

export default function Demo() {
  const [i, setI] = useState(0);
  return (
    <div className="w-full">
      <div className="mb-3 flex gap-2">
        {steps.map((s, n) => (
          <button key={n} onClick={() => setI(n)} className={`h-2 flex-1 rounded-full ${n <= i ? "bg-neutral-900" : "bg-neutral-200"}`} aria-label={s.t} />
        ))}
      </div>
      <TransitionPanel
        activeIndex={i}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        variants={{ enter: { opacity: 0, x: 40, filter: "blur(4px)" }, center: { opacity: 1, x: 0, filter: "blur(0px)" }, exit: { opacity: 0, x: -40, filter: "blur(4px)" } }}
      >
        {steps.map((s) => (
          <div key={s.t} className="rounded-2xl bg-white p-5 shadow">
            <h3 className="text-xl font-semibold">{s.t}</h3>
            <p className="text-neutral-500">{s.d}</p>
          </div>
        ))}
      </TransitionPanel>
      <button onClick={() => setI((i + 1) % steps.length)} className="mt-4 w-full rounded-2xl bg-neutral-900 py-3 font-semibold text-white">Next</button>
    </div>
  );
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

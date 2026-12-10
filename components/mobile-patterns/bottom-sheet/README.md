# Bottom Sheet

BottomSheet — an iOS-style draggable bottom sheet built on Vaul (MIT, Emil Kowalski). Drag the handle to resize between snap points or swipe it away.

<img src="preview.png" alt="Bottom Sheet preview" width="300">

## Files

- `BottomSheet.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i vaul
```

## Usage

```tsx
import { useState } from "react"
import { Link2, MessageCircle, Mail, Share } from "lucide-react"
import { BottomSheet } from "./BottomSheet"

const actions = [
  { icon: MessageCircle, label: "Message", color: "bg-green-500" },
  { icon: Mail, label: "Mail", color: "bg-sky-500" },
  { icon: Link2, label: "Copy link", color: "bg-neutral-500" },
  { icon: Share, label: "More", color: "bg-violet-500" },
]

export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="min-h-[600px]">
      <button onClick={() => setOpen(true)} className="w-full rounded-2xl bg-neutral-900 py-3 font-semibold text-white">Share progress</button>
      <BottomSheet open={open} onOpenChange={setOpen} title="Share your streak" description="Drag down to close.">
        <div className="grid grid-cols-4 gap-3 pb-4">
          {actions.map(({ icon: Icon, label, color }) => (
            <button key={label} className="flex flex-col items-center gap-2 text-xs text-neutral-700">
              <span className={`flex size-14 items-center justify-center rounded-2xl text-white ${color}`}><Icon className="size-6" /></span>
              {label}
            </button>
          ))}
        </div>
        <button onClick={() => setOpen(false)} className="mb-2 w-full rounded-2xl bg-neutral-100 py-3 font-semibold">Cancel</button>
      </BottomSheet>
    </div>
  )
}
```

Built on [Vaul](https://github.com/emilkowalski/vaul) (MIT).

## Credit

Original component, MIT license.

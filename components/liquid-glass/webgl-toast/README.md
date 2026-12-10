# WebGL Toast

GlassToast — news that arrives on the page. The page leans in towards the place the toast is about to stand, the toast comes up out of it, and a ripple runs out as the page lets go (glass-gather.ts). Toasts pile up behind the newest one. Press the pile and it opens into a list under a header of two glass buttons: one shows less (the list folds back into the pile), one clears it. Each toast is swiped away, closed from its corner, or leaves by itself.  <GlassToaster />                                   // once, near the root of your app  toast('Event created')                             // from anywhere toast.success('Changes saved', { description: 'Friday at 10:00' }) toast('Message archived', { action: { label: 'Undo', onAction: restore } }) toast.promise(save(), { loading: 'Saving…', success: 'Saved', error: 'Could not save' })  A toast shows its type's icon, its title, its description, its action and a close button in its corner. For a toast of your own (an avatar, a second line), render it yourself:  <GlassToaster> {(item) => ( <GlassToast icon={<Avatar user={item.data} />}> <GlassToastTitle /> <GlassToastDescription /> <GlassToastAction /> </GlassToast> )} </GlassToaster>  `side` and `align` place the stack (top end by default), `maxVisible` is how many show at once, `title` names the open list, `labels` puts its buttons' words in the page's language, `expanded` keeps it a list, and `gather={false}` leaves the page still as a toast arrives. `createToaster()` makes a second queue for a second `<GlassToaster toaster={…}>`. UI SDK owns the behaviour (the queue and its timers, the top layer, the stack's measures, the swipe, F6 and Escape, the announcements); the kit's engine owns the material: the glass of every surface that opens over the page. Needs @ui-sdk/core and @ui-sdk/react. Without WebGL2 it is a plain frosted panel and the page stays still. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

<img src="preview.png" alt="WebGL Toast preview" width="300">

## Files

- `demo.tsx`
- `glass-toast.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @ui-sdk/react
```

## Usage

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '../webgl'
import { createToaster, GlassToaster } from '../webgl-toast/glass-toast'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const NEWS = [
  { title: 'Event created', description: 'Friday, June 12 at 10:00', action: 'Undo' },
  { title: 'Message sent', description: 'To the whole design team', action: 'Undo' },
  { title: 'Hollis joined the board', description: 'They can edit the launch plan', action: 'Open' },
  { title: 'Invoice sent', description: 'Inès Moreau · $240.00', action: 'View' },
]

// Press it: at the top right of the screen the page leans in, a toast comes up out of it and a
// ripple runs out as the page lets go. Press again and the toasts pile up behind the newest.
// Press the pile and it opens into a list under its header: Show less folds it back, and the
// cross opens into Clear under the pointer. Swipe a toast down, close it from its
// corner, or wait: each leaves by itself after five seconds.
// The toaster here is the demo's own (`createToaster`), so its toasts do not mix with the page's.
// In an app, place `<GlassToaster />` once and call `toast()` from anywhere.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const notify = () => {
    const news = NEWS[count.current++ % NEWS.length]
    toast(news.title, { description: news.description, action: { label: news.action } })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Notification01Icon} />} iconPosition="start" onClick={notify}>
        Notify
      </GlassButton>
      <GlassToaster toaster={toast} title="Notifications" />
    </div>
  )
}
```

## Credit

From [Liquid Glass UI (WebGL)](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen, MIT license.

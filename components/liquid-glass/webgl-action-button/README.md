# WebGL Action Button

GlassActionButton — a button for one async action, whose arrow is a separate glass droplet. Press it and the droplet melts into the body (the kit's one gooey effect) and stays merged while the action runs and after it succeeds:  idle      [ Deploy ]  ( → )      the arrow floats apart as a droplet pending   [ Deploying     ◌ ]    merged; a spinner turns where the arrow was success   [ Deployed      ✓ ]    still merged; a check draws itself in, and the glass swells, stretching the label with it. It stays swollen until the label is in, waits, then lets go  <GlassActionButton material="tinted" className="bg-neutral-900 text-white" pendingLabel="Deploying" successLabel="Deployed" onAction={deploy}            // return the promise: pending lasts until it settles > Deploy </GlassActionButton>  If the action throws, the droplet splits off again, `errorLabel` takes the label's place until the next press and `onActionError` is called. `resetAfter` (ms) splits it off again after a success; by default it stays merged. Change `resetKey` to split it off yourself ("Start over"): the button stays mounted, so the droplet springs out and the label morphs back instead of snapping. A label that is plain text changes letter by letter, each coming out of a blur and the dark; any other label rises in as one piece.  `sweep` is for the one action that turns the whole page (Publish, Pay, Sign in): the page leans in towards where the band will come from (the top of the screen, unless `from` says otherwise) while the action runs, and when it succeeds a band of colour crosses the screen with the next page behind it. It is `sweepPage` of glass-sweep.ts, called from the button, which is left as it is, live, while the page leans in:  <GlassActionButton pendingLabel="Publishing" successLabel="Published" onAction={publish}                                   // what the page waits on sweep={{ change: () => router.push('/published') }}  // what turns it; `from` and `colors` too > Publish </GlassActionButton>  After glimm's "Publish" demo (glimm.dev, MIT, Noman Ijaz), the one captioned "Click Publish": its button calls the page effect with the button's middle (`at`; here it is where the band comes from, as `sweepFrom` gives it), the request (`work`) and the route change (`change`), and shows "Publishing" and a spinner meanwhile. That effect is the one glass-sweep.ts is ported from, so nothing of it is written again here: this file hands the sweep its own action as the work, and lands its success inside the change. Without WebGL2 it is a plain button with a divider. COPY VERBATIM. MIT.

<img src="preview.png" alt="WebGL Action Button preview" width="300">

## Files

- `demo.tsx`
- `glass-action-button.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionButton } from '../webgl'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// The wave in blue: deep, vivid, light and pale, as `colors` reads them.
const BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']

// Press it: the arrow droplet melts into the button and stays merged.
// "Start over" changes `resetKey`: the droplet splits off again and the label morphs back.
// Each new label comes in letter by letter.
// `sweep` is for the one action that changes the whole screen: the page leans in towards the
// button while the deploy runs, and on the success the wave opens as a ring from the button
// (`from: 'center'`) with the kit's own settings, only its colours turned blue (`colors`).
// Give it `change` too to turn the page behind the wave; leave `sweep` out for an ordinary action.
export default function Demo() {
  const [run, setRun] = useState(0)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassActionButton
        resetKey={run}
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={() => wait(1400)}
        sweep={{ from: 'center', colors: BLUE }}
      >
        Deploy to production
      </GlassActionButton>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <HugeiconsIcon icon={RotateCcwIcon} className="size-3.5" />
        Start over
      </button>
    </div>
  )
}
```

## Credit

From [Liquid Glass UI (WebGL)](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen, MIT license.

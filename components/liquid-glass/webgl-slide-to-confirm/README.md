# WebGL Slide To Confirm

GlassSlideToConfirm — a slide-to-confirm track whose thumb is a liquid glass lens. Drag the thumb to the end to run one deliberate action; let go early and it springs back:  <GlassSlideToConfirm pendingLabel="Sending" successLabel="Sent" onConfirm={send}> Slide to send $240 </GlassSlideToConfirm>  idle      ( › )  Slide to send $240       the thumb rests as frosted white glass; the label is dim and a band of light keeps crossing it, at rest and under the glass alike (`shimmer`) drag      ███═( › )  to send $240         clear glass: it bends the fill and the label it passes and stretches with its speed; its icon takes the fill's text colour; the fill trails it on a bridge that thins as they pull apart, and the track swells around it like a membrane. The end confirms as the thumb reaches it, finger still down; against the start the wall gives a little pending              Sending ((◌))        the track draws in to a ring around the thumb; the chevron gives way to a spinner success                 Sent  ( ✓ )       the glass takes the fill's colour and the chevron's stroke bends into a check. It stays confirmed, unless `resetAfter` is set: then the track opens first, the label leaving with its edge, and the thumb flies home after it, squashing a little as it lands against the start  Keyboard: arrow keys move the thumb in tenths, End confirms, Home returns, and holding Space or Enter glides it to the end. Colour the fill with `fillClassName`. Without WebGL2 or with reduced motion the thumb is a plain white disc that follows the finger. COPY VERBATIM. MIT.

<img src="preview.png" alt="WebGL Slide To Confirm preview" width="300">

## Files

- `demo.tsx`
- `glass-slide-to-confirm.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { GlassSlideToConfirm } from '../webgl'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Short and chunky: the `xl` track in a narrow width, with a one-word label.
export default function Demo() {
  return (
    <GlassSlideToConfirm className="max-w-64" size="xl" pendingLabel="Sending" successLabel="Sent" resetAfter={2600} onConfirm={() => wait(1400)}>
      Send
    </GlassSlideToConfirm>
  )
}
```

## Credit

From [Liquid Glass UI (WebGL)](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen, MIT license.

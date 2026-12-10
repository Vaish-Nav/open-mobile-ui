# Infinite Slider

Infinite Slider from Motion Primitives.

<img src="preview.png" alt="Infinite Slider preview" width="300">

## Files

- `demo.tsx`
- `infinite-slider.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i motion react-use-measure
```

## Usage

```tsx
import { InfiniteSlider } from "./infinite-slider";

const cards = ["🇪🇸 Spanish", "🇫🇷 French", "🇯🇵 Japanese", "🇩🇪 German", "🇮🇹 Italian", "🇰🇷 Korean"];

export default function Demo() {
  return (
    <InfiniteSlider gap={12} speed={40} className="w-full">
      {cards.map((c) => <div key={c} className="whitespace-nowrap rounded-2xl bg-white px-5 py-4 font-semibold shadow">{c}</div>)}
    </InfiniteSlider>
  );
}
```

## Credit

From [Motion Primitives](https://github.com/ibelick/motion-primitives) by ibelick, MIT license.

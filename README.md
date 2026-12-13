<h1 align="center">Open Mobile UI</h1>

<p align="center"><strong>An open collection of 76 mobile UI components for React and Tailwind CSS.</strong><br>
Liquid glass, playful game-like pop, motion, native mobile patterns, neobrutalism, claymorphism and mascots. One folder per component: copy it into your app and make it yours.</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149eca.svg">
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8.svg">
  <img alt="Components" src="https://img.shields.io/badge/components-76-ff8f1f.svg">
</p>

<p align="center"><a href="https://vaish-nav.github.io/open-mobile-ui/"><img src="docs/open-mobile-ui-launch.gif" alt="Open Mobile UI in 15 seconds" width="860"></a><br>
<sub>15-second launch video (sound on in the MP4) · <a href="playground/public/open-mobile-ui-launch.mp4">MP4</a> · <a href="https://vaish-nav.github.io/open-mobile-ui/">play it on the live gallery</a></sub></p>

![Open Mobile UI](docs/hero.png)

## How it's organised

```
components/
  liquid-glass/      SVG-filter glass + webgl-* glass that refracts the page
  playful-pop/       chunky, bouncy learning-app UI (original)
  animations/        motion components
  mobile-patterns/   sheets, toasts, iOS/Material screens, HeroUI
  neobrutalism/      hard shadows, thick borders
  claymorphism/      puffy pastel cushions
  mascots/           kawaii characters + Rive animations
    <component>/
      Component.tsx  the component
      demo.tsx       a working example
      preview.png    what it looks like on a phone (390 × 844)
      README.md      install, usage and credit
    _shared/         helpers some components in the category import
    theme.css        tokens and keyframes for the category
lib/utils.ts         cn() helper
playground/          gallery that renders every demo in a phone frame
```

## Use a component

Requirements: React 19, Tailwind CSS v4, and an `@/` path alias (for `@/lib/utils`).

1. Copy `lib/utils.ts` into your project once.
2. Copy the component's folder (and its category's `theme.css`, plus `_shared/` if the README says so).
3. Import the category theme from your Tailwind CSS file: `@import "./components/playful-pop/theme.css";`
4. Install the packages listed in the component's README, e.g. `npm i motion`.

```tsx
import { ChunkyButton } from "@/components/playful-pop/chunky-button/ChunkyButton"

<ChunkyButton block size="lg">Continue</ChunkyButton>
```

## Run the gallery

```sh
npm install
npm run dev          # http://localhost:5199
npm run build        # typecheck + static build in dist/
npm run screenshots  # re-render every preview.png
```

Every demo renders in its own phone-sized frame with only its category's CSS, so styles never clash.

## Components

### Liquid Glass · 23

Apple-style refractive glass. Two sets: SVG-filter glass for everyday controls, and `webgl-*` components that really bend what's behind them.

![Liquid Glass](docs/liquid-glass.png)

[button](components/liquid-glass/button) · [checkbox](components/liquid-glass/checkbox) · [navigation](components/liquid-glass/navigation) · [permission-dialog](components/liquid-glass/permission-dialog) · [progress](components/liquid-glass/progress) · [rating](components/liquid-glass/rating) · [search-bar](components/liquid-glass/search-bar) · [sheet](components/liquid-glass/sheet) · [slide-menu](components/liquid-glass/slide-menu) · [slider](components/liquid-glass/slider) · [snackbar](components/liquid-glass/snackbar) · [splash-screen](components/liquid-glass/splash-screen) · [stepper](components/liquid-glass/stepper) · [toggle](components/liquid-glass/toggle) · [webgl-action-button](components/liquid-glass/webgl-action-button) · [webgl-button](components/liquid-glass/webgl-button) · [webgl-card](components/liquid-glass/webgl-card) · [webgl-date-reel](components/liquid-glass/webgl-date-reel) · [webgl-search](components/liquid-glass/webgl-search) · [webgl-slide-to-confirm](components/liquid-glass/webgl-slide-to-confirm) · [webgl-switch](components/liquid-glass/webgl-switch) · [webgl-tabs](components/liquid-glass/webgl-tabs) · [webgl-toast](components/liquid-glass/webgl-toast)

### Playful Pop · 10

Chunky, bouncy, game-like learning UI in the style of language-learning apps: 3D press buttons, a winding lesson path, streaks, hearts, answer tiles, XP bursts and a word bank. Original components.

![Playful Pop](docs/playful-pop.png)

[answer-tile](components/playful-pop/answer-tile) · [chunky-button](components/playful-pop/chunky-button) · [feedback-banner](components/playful-pop/feedback-banner) · [hearts](components/playful-pop/hearts) · [lesson-complete](components/playful-pop/lesson-complete) · [lesson-path](components/playful-pop/lesson-path) · [progress-bar](components/playful-pop/progress-bar) · [streak-counter](components/playful-pop/streak-counter) · [word-bank](components/playful-pop/word-bank) · [xp-burst](components/playful-pop/xp-burst)

### Motion & Animations · 18

Text effects, counters, lists, marquees and buttons that move, from Magic UI and Motion Primitives.

![Motion & Animations](docs/animations.png)

[animated-background](components/animations/animated-background) · [animated-circular-progress-bar](components/animations/animated-circular-progress-bar) · [animated-list](components/animations/animated-list) · [animated-number](components/animations/animated-number) · [blur-fade](components/animations/blur-fade) · [infinite-slider](components/animations/infinite-slider) · [magnetic](components/animations/magnetic) · [marquee](components/animations/marquee) · [number-ticker](components/animations/number-ticker) · [pulsating-button](components/animations/pulsating-button) · [ripple-button](components/animations/ripple-button) · [shimmer-button](components/animations/shimmer-button) · [sliding-number](components/animations/sliding-number) · [sparkles-text](components/animations/sparkles-text) · [text-effect](components/animations/text-effect) · [text-loop](components/animations/text-loop) · [text-shimmer](components/animations/text-shimmer) · [transition-panel](components/animations/transition-panel)

### Mobile Patterns · 7

Native-feeling building blocks: a draggable bottom sheet (Vaul), toasts (Sonner), iOS and Material screens and tab bars (Konsta UI), cards and controls (HeroUI).

![Mobile Patterns](docs/mobile-patterns.png)

[bottom-sheet](components/mobile-patterns/bottom-sheet) · [heroui-controls](components/mobile-patterns/heroui-controls) · [heroui-plan-card](components/mobile-patterns/heroui-plan-card) · [konsta-ios-settings](components/mobile-patterns/konsta-ios-settings) · [konsta-material-list](components/mobile-patterns/konsta-material-list) · [konsta-tabbar](components/mobile-patterns/konsta-tabbar) · [toast](components/mobile-patterns/toast)

### Neobrutalism · 8

Thick borders, hard shadows and loud color, from neobrutalism-components.

![Neobrutalism](docs/neobrutalism.png)

[avatar](components/neobrutalism/avatar) · [badge](components/neobrutalism/badge) · [button](components/neobrutalism/button) · [card](components/neobrutalism/card) · [input](components/neobrutalism/input) · [progress](components/neobrutalism/progress) · [switch](components/neobrutalism/switch) · [tabs](components/neobrutalism/tabs)

### Claymorphism · 6

Puffy, pastel, cushioned controls from 1st-Pouf.

![Claymorphism](docs/claymorphism.png)

[bottom-nav](components/claymorphism/bottom-nav) · [button](components/claymorphism/button) · [number-input](components/claymorphism/number-input) · [progress](components/claymorphism/progress) · [segmented](components/claymorphism/segmented) · [toggle](components/claymorphism/toggle)

### Mascots · 4

Characters with moods (react-kawaii) and interactive Rive animations for onboarding, feedback and empty states.

![Mascots](docs/mascots.png)

[kawaii-mascot](components/mascots/kawaii-mascot) · [mascot-speech](components/mascots/mascot-speech) · [rive-avatar](components/mascots/rive-avatar) · [rive-rating](components/mascots/rive-rating)

## Credits and license

Open Mobile UI is [MIT licensed](LICENSE). It brings together components from open-source projects, adapted to one folder-per-component layout. Their code keeps its original license and copyright; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [`licenses/`](licenses/). Thank you to Magic UI, Motion Primitives, neobrutalism-components, 1st-Pouf, Liquid Glass Component Library, Liquid Glass UI, Konsta UI, Vaul, Sonner, HeroUI, react-kawaii and Rive.

The Playful Pop set is inspired by the tactile style of language-learning apps. It is not affiliated with Duolingo and uses none of its logos, characters or fonts.

Contributions welcome: add a folder with the component, a `demo.tsx`, and run `npm run screenshots`.

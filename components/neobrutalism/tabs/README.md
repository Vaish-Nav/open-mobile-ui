# Tabs

Tabs from neobrutalism-components.

<img src="preview.png" alt="Tabs preview" width="300">

## Files

- `demo.tsx`
- `tabs.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i @base-ui/react class-variance-authority
```

## Usage

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

export default function Demo() {
  return (
    <Tabs defaultValue="learn" className="w-full">
      <TabsList className="w-full">
        <TabsTrigger value="learn">Learn</TabsTrigger>
        <TabsTrigger value="practice">Practice</TabsTrigger>
        <TabsTrigger value="league">League</TabsTrigger>
      </TabsList>
      <TabsContent value="learn" className="pt-4">Pick up where you left off: Unit 2, lesson 4.</TabsContent>
      <TabsContent value="practice" className="pt-4">Review 14 words you got wrong this week.</TabsContent>
      <TabsContent value="league" className="pt-4">You are 3rd in the Gold league.</TabsContent>
    </Tabs>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

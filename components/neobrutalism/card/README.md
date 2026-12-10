# Card

Card from neobrutalism-components.

<img src="preview.png" alt="Card preview" width="300">

## Files

- `card.tsx`
- `demo.tsx`
- needs `../theme.css` (tokens and keyframes for this category)

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

## Usage

```tsx
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";
import { Button } from "../button/button";

export default function Demo() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Spanish · Unit 2</CardTitle>
        <CardDescription>Ordering food, 12 lessons</CardDescription>
      </CardHeader>
      <CardContent>
        <p>You are 3 lessons away from finishing this unit.</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Continue</Button>
      </CardFooter>
    </Card>
  );
}
```

## Credit

From [neobrutalism-components](https://github.com/ekmas/neobrutalism-components) by Samuel Breznjak, MIT license.

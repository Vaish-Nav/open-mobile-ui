import { useState } from "react"
import { RiveRating } from "./RiveRating"

export default function Demo() {
  const [r, setR] = useState<number | null>(null)
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <p className="text-xl font-semibold">How was this lesson?</p>
      <RiveRating onRate={setR} />
      <p className="text-sm text-neutral-500">{r ? `You rated it ${r} / 5` : "Tap a star"}</p>
    </div>
  )
}

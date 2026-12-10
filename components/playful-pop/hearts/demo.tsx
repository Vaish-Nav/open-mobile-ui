import { useState } from "react"
import { Hearts } from "./Hearts"
import { ChunkyButton } from "../chunky-button/ChunkyButton"

export default function Demo() {
  const [v, setV] = useState(4)
  return (
    <div className="font-pop flex w-full flex-col items-center gap-6">
      <Hearts value={v} />
      <Hearts value={v} layout="compact" />
      <div className="grid w-full grid-cols-2 gap-3">
        <ChunkyButton variant="danger" onClick={() => setV(Math.max(0, v - 1))}>Lose one</ChunkyButton>
        <ChunkyButton variant="secondary" onClick={() => setV(Math.min(5, v + 1))}>Refill</ChunkyButton>
      </div>
    </div>
  )
}

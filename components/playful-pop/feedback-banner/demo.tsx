import { useState } from "react"
import { FeedbackBanner } from "./FeedbackBanner"

export default function Demo() {
  const [status, setStatus] = useState<"correct" | "wrong">("correct")
  const [open, setOpen] = useState(true)
  return (
    <div className="font-pop relative -m-6 min-h-[600px] overflow-hidden p-6">
      <p className="text-2xl font-extrabold text-pop-ink">Translate this sentence</p>
      <p className="mt-3 text-lg text-pop-muted">“Yo bebo agua.”</p>
      <div className="mt-6 flex gap-3">
        <button className="text-sm font-extrabold uppercase text-pop-green" onClick={() => { setStatus("correct"); setOpen(true) }}>Show correct</button>
        <button className="text-sm font-extrabold uppercase text-pop-red" onClick={() => { setStatus("wrong"); setOpen(true) }}>Show wrong</button>
      </div>
      <FeedbackBanner open={open} status={status} solution="I drink water." onAction={() => setOpen(false)} />
    </div>
  )
}

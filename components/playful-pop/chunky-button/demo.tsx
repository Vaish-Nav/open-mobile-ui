import { Lock, Star } from "lucide-react"
import { ChunkyButton } from "./ChunkyButton"

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-3">
      <ChunkyButton block size="lg">Continue</ChunkyButton>
      <ChunkyButton block variant="secondary">Practice</ChunkyButton>
      <ChunkyButton block variant="outline">Use keyboard</ChunkyButton>
      <div className="grid grid-cols-2 gap-3">
        <ChunkyButton variant="super"><Star className="size-4" /> Super</ChunkyButton>
        <ChunkyButton variant="gold">Claim</ChunkyButton>
        <ChunkyButton variant="danger">Quit</ChunkyButton>
        <ChunkyButton variant="locked" disabled><Lock className="size-4" /> Locked</ChunkyButton>
      </div>
    </div>
  )
}

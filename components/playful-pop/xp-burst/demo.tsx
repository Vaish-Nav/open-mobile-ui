import { useEffect } from "react"
import { XpBurst } from "./XpBurst"
import { ChunkyButton } from "../chunky-button/ChunkyButton"

function AutoFire({ fire }: { fire: (n?: number) => void }) {
  useEffect(() => { const t = setTimeout(() => fire(15), 500); return () => clearTimeout(t) }, [fire])
  return null
}

export default function Demo() {
  return (
    <div className="flex w-full justify-center pt-24">
      <XpBurst>
        {(fire) => (
          <>
            <AutoFire fire={fire} />
            <ChunkyButton size="lg" variant="gold" onClick={() => fire(10)}>Claim XP</ChunkyButton>
          </>
        )}
      </XpBurst>
    </div>
  )
}

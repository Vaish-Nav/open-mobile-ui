// RiveRating — an interactive Rive star rating (rive-react example file, MIT).
// Rive animations are designed in the Rive editor and driven by state machines.
import { useEffect } from "react"
import { EventType, RiveEventType, useRive } from "@rive-app/react-canvas"
import ratingUrl from "./rating.riv?url"

export function RiveRating({ onRate, className = "h-48 w-full" }: { onRate?: (rating: number) => void; className?: string }) {
  const { rive, RiveComponent } = useRive({ src: ratingUrl, stateMachines: "State Machine 1", autoplay: true, automaticallyHandleEvents: true })
  useEffect(() => {
    if (!rive || !onRate) return
    const handler = (e: { data?: unknown }) => {
      const d = e.data as { type?: RiveEventType; properties?: { rating?: number } }
      if (d?.type === RiveEventType.General && typeof d.properties?.rating === "number") onRate(d.properties.rating)
    }
    rive.on(EventType.RiveEvent, handler)
    return () => rive.off(EventType.RiveEvent, handler)
  }, [rive, onRate])
  return <RiveComponent className={className} />
}

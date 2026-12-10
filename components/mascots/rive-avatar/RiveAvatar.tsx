// RiveAvatar — an animated character from a .riv file (rive-react example, MIT).
// Swap the .riv and artboard for your own mascot made in the Rive editor or CLI.
import { useRive } from "@rive-app/react-canvas"
import avatarsUrl from "./avatars.riv?url"

export function RiveAvatar({ artboard = "Avatar 3", className = "size-56" }: { artboard?: string; className?: string }) {
  const { RiveComponent } = useRive({ src: avatarsUrl, artboard, autoplay: true })
  return <RiveComponent className={className} />
}

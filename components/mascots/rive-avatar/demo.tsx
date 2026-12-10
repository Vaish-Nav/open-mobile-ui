import { RiveAvatar } from "./RiveAvatar"

export default function Demo() {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <RiveAvatar />
      <div className="flex gap-2">
        <RiveAvatar artboard="Avatar 1" className="size-24" />
        <RiveAvatar artboard="Avatar 2" className="size-24" />
      </div>
    </div>
  )
}

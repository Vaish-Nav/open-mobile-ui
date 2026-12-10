// MobileToaster — Sonner (MIT, Emil Kowalski) preset for phones: top-center,
// rounded pill toasts, swipe to dismiss. Call toast() from anywhere.
import { Toaster, toast } from "sonner"

export function MobileToaster() {
  return (
    <Toaster
      position="top-center"
      offset={16}
      visibleToasts={3}
      toastOptions={{
        classNames: {
          toast: "!rounded-2xl !border-0 !shadow-[0_8px_30px_rgba(0,0,0,.12)] !py-3",
          title: "!font-semibold",
        },
      }}
    />
  )
}

export { toast }

// BottomSheet — an iOS-style draggable bottom sheet built on Vaul (MIT, Emil Kowalski).
// Drag the handle to resize between snap points or swipe it away.
import { Drawer } from "vaul"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export interface BottomSheetProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactNode
  title?: string
  description?: string
  children?: ReactNode
  /** Where the sheet portals to; defaults to document.body. */
  container?: HTMLElement | null
  className?: string
}

export function BottomSheet({ open, onOpenChange, trigger, title, description, children, container, className }: BottomSheetProps) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange} container={container}>
      {trigger && <Drawer.Trigger asChild>{trigger}</Drawer.Trigger>}
      <Drawer.Portal container={container}>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/40" />
        <Drawer.Content
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 mt-24 flex max-h-[92%] flex-col rounded-t-[28px] bg-white pb-[max(env(safe-area-inset-bottom),16px)] outline-none",
            className,
          )}
        >
          <div className="mx-auto mt-3 h-1.5 w-10 shrink-0 rounded-full bg-neutral-300" />
          <div className="overflow-y-auto px-5 pt-4">
            {title && <Drawer.Title className="text-xl font-semibold text-neutral-900">{title}</Drawer.Title>}
            {description && <Drawer.Description className="mt-1 text-sm text-neutral-500">{description}</Drawer.Description>}
            <div className="mt-4">{children}</div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}

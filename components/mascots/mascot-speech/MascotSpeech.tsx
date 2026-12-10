// MascotSpeech — a mascot that "says" a line in a speech bubble, typing it out
// word by word. Good for lesson prompts and onboarding.
import { motion } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export interface MascotSpeechProps {
  mascot: ReactNode
  text: string
  side?: "left" | "right"
  className?: string
}

export function MascotSpeech({ mascot, text, side = "left", className }: MascotSpeechProps) {
  const words = text.split(" ")
  return (
    <div className={cn("flex items-end gap-2", side === "right" && "flex-row-reverse", className)}>
      <div className="shrink-0">{mascot}</div>
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        style={{ originX: side === "left" ? 0 : 1, originY: 1 }}
        className="relative mb-6 rounded-2xl border-2 border-neutral-200 bg-white px-4 py-3 text-lg font-semibold text-neutral-800"
      >
        {words.map((w, i) => (
          <motion.span key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.08 }}>
            {w}{" "}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}

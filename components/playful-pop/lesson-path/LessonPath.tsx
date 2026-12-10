// LessonPath — a winding path of round lesson nodes. The current node bobs and
// shows a "START" bubble; completed nodes are golden, future ones are locked.
import { motion } from "motion/react"
import { Check, Crown, Lock, Star } from "lucide-react"
import { cn } from "@/lib/utils"

export type LessonState = "done" | "current" | "locked"
export interface LessonNode {
  id: string
  state: LessonState
  kind?: "lesson" | "chest" | "crown"
  label?: string
}

export interface LessonPathProps {
  nodes: LessonNode[]
  onSelect?: (node: LessonNode) => void
  /** How far nodes swing left and right, in px. */
  swing?: number
  className?: string
}

const SWING = [0, 1, 1.4, 1, 0, -1, -1.4, -1]

export function LessonPath({ nodes, onSelect, swing = 44, className }: LessonPathProps) {
  return (
    <div className={cn("font-pop flex flex-col items-center gap-5 py-4", className)}>
      {nodes.map((node, i) => {
        const x = SWING[i % SWING.length] * swing
        const Icon = node.kind === "crown" ? Crown : node.state === "done" ? Check : node.state === "locked" ? Lock : Star
        const current = node.state === "current"
        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.6, x }}
            animate={{ opacity: 1, scale: 1, x }}
            transition={{ type: "spring", stiffness: 400, damping: 18, delay: i * 0.06 }}
            className={cn("relative", current && "mt-10")}
          >
            {current && (
              <motion.div
                className="absolute -top-11 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-xl border-2 border-pop-line bg-white px-3 py-1.5 text-sm font-extrabold uppercase text-pop-green"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
              >
                {node.label ?? "Start"}
                <span className="absolute -bottom-[7px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-pop-line bg-white" />
              </motion.div>
            )}
            {current && (
              <motion.span
                className="absolute inset-[-8px] rounded-full border-[6px] border-pop-green/30"
                animate={{ scale: [1, 1.12, 1], opacity: [0.9, 0.4, 0.9] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              />
            )}
            <motion.button
              type="button"
              aria-label={node.label ?? `Lesson ${i + 1}`}
              disabled={node.state === "locked"}
              onClick={() => onSelect?.(node)}
              whileTap={{ scale: 0.92, y: 4 }}
              className={cn(
                "relative flex size-[70px] items-center justify-center rounded-full border-b-[7px] text-white transition-colors",
                node.state === "done" && "border-pop-yellow-dark bg-pop-yellow",
                current && "border-pop-green-dark bg-pop-green",
                node.state === "locked" && "border-pop-line-dark bg-pop-line text-pop-muted",
              )}
            >
              <Icon className="size-8" strokeWidth={3} />
            </motion.button>
          </motion.div>
        )
      })}
    </div>
  )
}

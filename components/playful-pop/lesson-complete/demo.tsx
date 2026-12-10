import { motion } from "motion/react"
import { LessonComplete } from "./LessonComplete"
import { ChunkyButton } from "../chunky-button/ChunkyButton"

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-8">
      <LessonComplete
        hero={
          <motion.div
            className="text-8xl"
            animate={{ y: [0, -14, 0], rotate: [0, -6, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            🏆
          </motion.div>
        }
      />
      <ChunkyButton block size="lg">Claim XP</ChunkyButton>
    </div>
  )
}

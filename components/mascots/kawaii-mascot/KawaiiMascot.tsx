// KawaiiMascot — a cute character (from react-kawaii, MIT) that reacts with a
// mood and a little bounce whenever its mood changes.
import { motion } from "motion/react"
import { Astronaut, Cat, Ghost, IceCream, Planet, Mug, type KawaiiProps } from "react-kawaii"

const characters = { cat: Cat, ghost: Ghost, planet: Planet, astronaut: Astronaut, iceCream: IceCream, mug: Mug }

export type MascotMood = NonNullable<KawaiiProps["mood"]>

export interface KawaiiMascotProps {
  character?: keyof typeof characters
  mood?: MascotMood
  size?: number
  color?: string
  idle?: boolean
}

export function KawaiiMascot({ character = "cat", mood = "happy", size = 160, color = "#FDA7DC", idle = true }: KawaiiMascotProps) {
  const C = characters[character]
  return (
    <motion.div
      key={mood}
      initial={{ scale: 0.8, y: 10 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 12 }}
    >
      <motion.div
        animate={idle ? { y: [0, -6, 0], rotate: [0, -2, 2, 0] } : undefined}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
      >
        <C size={size} mood={mood} color={color} />
      </motion.div>
    </motion.div>
  )
}

export interface Category {
  id: string
  title: string
  blurb: string
  /** Background of the phone screen behind the demos. */
  screen: string
  dark?: boolean
}

export const categories: Category[] = [
  { id: "liquid-glass", title: "Liquid Glass", blurb: "Apple-style refractive glass: SVG-filter glass for everyday controls, plus a WebGL set that bends what's behind it.", screen: "radial-gradient(120% 80% at 10% 0%, #3b82f6 0%, transparent 55%), radial-gradient(90% 70% at 100% 30%, #ec4899 0%, transparent 55%), radial-gradient(100% 80% at 30% 100%, #14b8a6 0%, transparent 60%), #0b1020", dark: true },
  { id: "playful-pop", title: "Playful Pop", blurb: "Chunky, bouncy, game-like learning UI in the style of language-learning apps: 3D buttons, lesson paths, streaks, hearts, XP bursts.", screen: "#ffffff" },
  { id: "animations", title: "Motion & Animations", blurb: "Text effects, counters, lists, marquees and buttons that move, from Magic UI and Motion Primitives.", screen: "#fafafa" },
  { id: "mobile-patterns", title: "Mobile Patterns", blurb: "Native-feeling building blocks: bottom sheets, toasts, iOS & Material screens and tab bars, HeroUI cards and controls.", screen: "#f2f2f7" },
  { id: "neobrutalism", title: "Neobrutalism", blurb: "Thick borders, hard shadows and loud color.", screen: "hsl(214, 95%, 93%)" },
  { id: "claymorphism", title: "Claymorphism", blurb: "Puffy, pastel, cushioned controls from 1st-Pouf.", screen: "#f0e9ff" },
  { id: "mascots", title: "Mascots", blurb: "Characters with moods and Rive animations for onboarding, feedback and empty states.", screen: "#fff7fb" },
]

export const demos = import.meta.glob<{ default: React.ComponentType; layout?: "center" | "top" | "fullscreen" }>(
  "../components/*/*/demo.tsx",
)

export function componentsOf(category: string) {
  return Object.keys(demos)
    .map((p) => p.split("/"))
    .filter((parts) => parts[2] === category)
    .map((parts) => parts[3])
    .sort()
}

export const title = (id: string) => id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).replace(/^Webgl /, "WebGL ").replace(/^Heroui /, "HeroUI ")

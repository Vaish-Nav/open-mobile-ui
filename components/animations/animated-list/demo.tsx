import { AnimatedList } from "./animated-list";

const notes = [
  { t: "Maya followed you", e: "👋", c: "#00C9A7" },
  { t: "New badge: Night owl", e: "🦉", c: "#FFB800" },
  { t: "You reached 500 XP", e: "⚡", c: "#FF3D71" },
  { t: "Lesson reminder", e: "⏰", c: "#1E86FF" },
];

export default function Demo() {
  return (
    <AnimatedList delay={1200} className="w-full">
      {[...notes, ...notes].map((n, i) => (
        <div key={i} className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,.08)]">
          <span className="flex size-10 items-center justify-center rounded-xl text-lg" style={{ background: n.c }}>{n.e}</span>
          <span className="font-medium">{n.t}</span>
        </div>
      ))}
    </AnimatedList>
  );
}

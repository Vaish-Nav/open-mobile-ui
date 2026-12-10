import { BottomNav } from "./BottomNav";

const primary = [
  { href: "/", label: "Home", icon: "overview", tone: "pink" },
  { href: "/stats", label: "Stats", icon: "chart", tone: "blue" },
  { href: "/alerts", label: "Alerts", icon: "alerts", tone: "yellow" },
] as const;

export default function Demo() {
  return (
    <div className="min-h-[560px]">
      <p className="text-center text-sm opacity-70">Bottom navigation sits at the bottom of the screen.</p>
      <BottomNav
        currentPath="/"
        primary={[...primary]}
        groups={[{ title: "More", items: [{ href: "/settings", label: "Settings", icon: "settings", tone: "mint" }] }]}
      />
    </div>
  );
}

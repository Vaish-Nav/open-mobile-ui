// TabBarScreen — bottom tab bar with Konsta UI (MIT). iOS look by default.
import { useState, type ReactNode } from "react"
import { App, Page, Navbar, Tabbar, TabbarLink, ToolbarPane, Block } from "konsta/react"
import { BookOpen, Dumbbell, Trophy, User } from "lucide-react"

const tabs: { id: string; label: string; icon: ReactNode; body: string }[] = [
  { id: "learn", label: "Learn", icon: <BookOpen className="size-6" />, body: "Pick up Unit 2, lesson 4." },
  { id: "practice", label: "Practice", icon: <Dumbbell className="size-6" />, body: "Review 14 words from this week." },
  { id: "league", label: "League", icon: <Trophy className="size-6" />, body: "You are 3rd in the Gold league." },
  { id: "me", label: "Profile", icon: <User className="size-6" />, body: "12-day streak · 4,280 XP" },
]

export function TabBarScreen({ theme = "ios" }: { theme?: "ios" | "material" }) {
  const [active, setActive] = useState("learn")
  const tab = tabs.find((t) => t.id === active)!
  return (
    <App theme={theme} safeAreas={false} className="!relative !h-full">
      <Page className="!relative">
        <Navbar title={tab.label} />
        <Block strong inset className="space-y-2">
          <p className="text-lg font-semibold">{tab.label}</p>
          <p className="opacity-70">{tab.body}</p>
        </Block>
        <Tabbar labels icons className="!fixed bottom-0 left-0">
          <ToolbarPane>
            {tabs.map((t) => (
              <TabbarLink key={t.id} active={active === t.id} onClick={() => setActive(t.id)} icon={t.icon} label={t.label} />
            ))}
          </ToolbarPane>
        </Tabbar>
      </Page>
    </App>
  )
}

// SettingsScreen — a native-feeling settings page built with Konsta UI (MIT).
// Pass theme="ios" or theme="material"; Konsta renders the right platform look.
import { useState } from "react"
import { App, Page, Navbar, BlockTitle, List, ListItem, Toggle, Searchbar } from "konsta/react"
import { Bell, Globe, Moon, Volume2, Shield, ChevronRight } from "lucide-react"

const tile = (bg: string, Icon: typeof Bell) => (
  <span className={`flex size-7 items-center justify-center rounded-lg text-white ${bg}`}><Icon className="size-4" /></span>
)

export function SettingsScreen({ theme = "ios" }: { theme?: "ios" | "material" }) {
  const [notif, setNotif] = useState(true)
  const [sound, setSound] = useState(true)
  const [dark, setDark] = useState(false)
  return (
    <App theme={theme} safeAreas={false} className="!relative !h-full">
      <Page className="!relative">
        <Navbar title="Settings" large={theme === "ios"} transparent={theme === "ios"} />
        <Searchbar placeholder="Search" />
        <BlockTitle>Learning</BlockTitle>
        <List strong inset>
          <ListItem title="Reminders" media={tile("bg-red-500", Bell)} after={<Toggle checked={notif} onChange={() => setNotif(!notif)} />} />
          <ListItem title="Sound effects" media={tile("bg-orange-500", Volume2)} after={<Toggle checked={sound} onChange={() => setSound(!sound)} />} />
          <ListItem title="Dark mode" media={tile("bg-indigo-500", Moon)} after={<Toggle checked={dark} onChange={() => setDark(!dark)} />} />
        </List>
        <BlockTitle>Account</BlockTitle>
        <List strong inset>
          <ListItem link title="Language" after="English" media={tile("bg-sky-500", Globe)} chevronIcon={<ChevronRight className="size-4 opacity-40" />} />
          <ListItem link title="Privacy" media={tile("bg-emerald-500", Shield)} chevronIcon={<ChevronRight className="size-4 opacity-40" />} />
        </List>
      </Page>
    </App>
  )
}

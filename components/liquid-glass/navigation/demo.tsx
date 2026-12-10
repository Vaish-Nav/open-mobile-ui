import { useState } from "react";
import { Home, Search, User } from "lucide-react";
import { LiquidGlassNavigation } from "./LiquidGlassNavigation";

export default function Demo() {
  const [active, setActive] = useState("Home");
  const items = [
    { label: "Home", icon: <Home size={16} /> },
    { label: "Search", icon: <Search size={16} /> },
    { label: "Me", icon: <User size={16} /> },
  ].map((i) => ({ ...i, active: active === i.label, onClick: () => setActive(i.label) }));
  return <div className="w-full"><LiquidGlassNavigation items={items} /></div>;
}

# Slide Menu

Slide Menu from Liquid Glass Component Library.

<img src="preview.png" alt="Slide Menu preview" width="300">

## Files

- `MobileSlideMenu.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion lucide-react
```

## Usage

```tsx
import { useState } from "react";
import { Home, Settings, User, Bell } from "lucide-react";
import { MobileSlideMenu } from "./MobileSlideMenu";

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-full min-h-[480px] overflow-hidden">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setOpen(true)}>Open menu</button>
      <MobileSlideMenu
        isOpen={open}
        onClose={() => setOpen(false)}
        variant="floating"
        sections={[
          { title: "Main", items: [
            { id: "home", label: "Home", icon: <Home size={18} /> },
            { id: "alerts", label: "Notifications", icon: <Bell size={18} />, badge: 3 },
          ] },
          { title: "Account", items: [
            { id: "profile", label: "Profile", icon: <User size={18} /> },
            { id: "settings", label: "Settings", icon: <Settings size={18} /> },
          ] },
        ]}
      />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

# Permission Dialog

Permission Dialog from Liquid Glass Component Library.

<img src="preview.png" alt="Permission Dialog preview" width="300">

## Files

- `MobilePermissionDialog.tsx`
- `demo.tsx`
- needs the helpers in `../_shared/` and `../theme.css`

## Install

Copy this folder into your app (React 19 + Tailwind CSS v4, with an `@/` alias pointing at the folder that holds `lib/utils.ts`).

```sh
npm i framer-motion
```

## Usage

```tsx
import { useState } from "react";
import { Bell, Camera, MapPin } from "lucide-react";
import { MobilePermissionDialog } from "./MobilePermissionDialog";

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative min-h-[480px]">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setOpen(true)}>Ask permissions</button>
      <MobilePermissionDialog
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Stay on track"
        message="Allow these so reminders and photo lessons work."
        permissions={[
          { id: "n", title: "Notifications", description: "Daily practice reminders", icon: <Bell size={18} /> },
          { id: "c", title: "Camera", description: "Scan words around you", icon: <Camera size={18} /> },
          { id: "l", title: "Location", description: "Find nearby study groups", icon: <MapPin size={18} />, granted: true },
        ]}
      />
    </div>
  );
}
```

## Credit

From [Liquid Glass Component Library](https://github.com/ObaidQatan/liquid-glass-component-library) by ObekasApps, MIT license.

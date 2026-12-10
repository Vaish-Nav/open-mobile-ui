import { useState } from "react";
import { LiquidGlassSheet } from "./LiquidGlassSheet";

export default function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative min-h-[480px]">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setOpen(true)}>Open sheet</button>
      <LiquidGlassSheet isOpen={open} onClose={() => setOpen(false)} title="Share progress" variant="detached">
        <p className="text-sm text-white/80">Send your 12-day streak to friends and keep each other going.</p>
      </LiquidGlassSheet>
    </div>
  );
}

import { useState } from "react";
import { LiquidGlassToggle } from "./LiquidGlassToggle";

export default function Demo() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="flex w-full flex-col gap-5">
      <LiquidGlassToggle checked={a} onChange={setA} label="Sound effects" description="Play sounds on answers" size="lg" />
      <LiquidGlassToggle checked={b} onChange={setB} label="Fluid mode" variant="fluid" size="lg" />
    </div>
  );
}

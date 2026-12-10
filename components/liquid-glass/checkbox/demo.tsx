import { useState } from "react";
import { LiquidGlassCheckbox } from "./LiquidGlassCheckbox";

export default function Demo() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <LiquidGlassCheckbox checked={a} onChange={setA} label="Remind me at 8 pm" size="lg" />
      <LiquidGlassCheckbox checked={b} onChange={setB} label="Weekly progress email" size="lg" />
      <LiquidGlassCheckbox indeterminate label="Some lessons downloaded" size="lg" />
    </div>
  );
}

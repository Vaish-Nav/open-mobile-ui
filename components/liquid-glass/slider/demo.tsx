import { useState } from "react";
import { LiquidGlassSlider } from "./LiquidGlassSlider";

export default function Demo() {
  const [v, setV] = useState(60);
  return <div className="w-full"><LiquidGlassSlider label="Volume" value={v} onChange={setV} showValue /></div>;
}

import { useState } from "react";
import { LiquidGlassRating } from "./LiquidGlassRating";

export default function Demo() {
  const [v, setV] = useState(4);
  return <LiquidGlassRating value={v} onChange={setV} size="lg" showValue />;
}

import { useState } from "react";
import { MobileStepper } from "./MobileStepper";

export default function Demo() {
  const [v, setV] = useState(3);
  return <MobileStepper label="Daily goal" value={v} onChange={setV} min={1} max={10} size="lg" />;
}

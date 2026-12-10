import { useState } from "react";
import { NumberInput } from "./NumberInput";

export default function Demo() {
  const [v, setV] = useState("2");
  return <NumberInput label="Cups of water" value={v} onChange={setV} min={0} max={12} step={1} />;
}

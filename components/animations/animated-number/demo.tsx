import { useEffect, useState } from "react";
import { AnimatedNumber } from "./animated-number";

export default function Demo() {
  const [v, setV] = useState(0);
  useEffect(() => { setV(2860); const t = setInterval(() => setV((x) => x + 120), 1800); return () => clearInterval(t); }, []);
  return <AnimatedNumber value={v} className="text-6xl font-semibold tabular-nums" springOptions={{ bounce: 0, duration: 1500 }} />;
}

import { useEffect, useState } from "react";
import { SlidingNumber } from "./sliding-number";

export default function Demo() {
  const [v, setV] = useState(7);
  useEffect(() => { const t = setInterval(() => setV((x) => (x + 1) % 100), 1200); return () => clearInterval(t); }, []);
  return (
    <div className="flex items-center gap-2 text-6xl font-bold tabular-nums">
      <SlidingNumber value={v} padStart /> <span className="text-2xl text-neutral-400">days</span>
    </div>
  );
}

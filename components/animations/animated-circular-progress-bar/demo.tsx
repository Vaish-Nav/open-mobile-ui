import { useEffect, useState } from "react";
import { AnimatedCircularProgressBar } from "./animated-circular-progress-bar";

export default function Demo() {
  const [v, setV] = useState(0);
  useEffect(() => { const t = setTimeout(() => setV(72), 300); return () => clearTimeout(t); }, []);
  return <AnimatedCircularProgressBar value={v} gaugePrimaryColor="#16a34a" gaugeSecondaryColor="rgba(0,0,0,0.08)" />;
}

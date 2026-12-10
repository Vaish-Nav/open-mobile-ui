import { LiquidGlassProgress } from "./LiquidGlassProgress";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <LiquidGlassProgress value={72} variant="gradient" size="lg" showValue />
      <LiquidGlassProgress value={4} max={7} variant="segmented" size="md" />
      <LiquidGlassProgress value={40} size="sm" animated />
    </div>
  );
}

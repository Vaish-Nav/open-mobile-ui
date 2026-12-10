import { ArrowRight, Heart } from "lucide-react";
import { LiquidGlassButton } from "./LiquidGlassButton";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-3">
      <LiquidGlassButton variant="primary" size="lg" fullWidth icon={<ArrowRight size={18} />} iconPosition="right">Continue</LiquidGlassButton>
      <LiquidGlassButton variant="secondary" size="lg" fullWidth icon={<Heart size={18} />}>Save for later</LiquidGlassButton>
      <LiquidGlassButton variant="ghost" fullWidth>Skip</LiquidGlassButton>
    </div>
  );
}

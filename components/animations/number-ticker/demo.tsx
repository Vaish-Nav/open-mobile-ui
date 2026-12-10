import { NumberTicker } from "./number-ticker";

export default function Demo() {
  return (
    <div className="text-center">
      <NumberTicker value={12480} className="text-6xl font-bold tracking-tight" />
      <p className="mt-2 text-sm text-neutral-500">total XP earned</p>
    </div>
  );
}

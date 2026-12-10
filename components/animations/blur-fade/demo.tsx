import { BlurFade } from "./blur-fade";

const items = ["Greetings", "Food & drink", "Travel", "Family", "Work"];

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-3">
      {items.map((t, i) => (
        <BlurFade key={t} delay={0.15 + i * 0.1} inView>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 font-medium shadow-sm">{t}</div>
        </BlurFade>
      ))}
    </div>
  );
}

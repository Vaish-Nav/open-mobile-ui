import { AnimatedBackground } from "./animated-background";

const tabs = ["Learn", "Practice", "League", "Profile"];

export default function Demo() {
  return (
    <div className="flex w-full rounded-full bg-neutral-100 p-1">
      <AnimatedBackground defaultValue="Learn" className="rounded-full bg-white shadow" transition={{ type: "spring", bounce: 0.25, duration: 0.4 }}>
        {tabs.map((t) => (
          <button key={t} data-id={t} type="button" className="flex-1 px-3 py-2 text-sm font-medium text-neutral-700">{t}</button>
        ))}
      </AnimatedBackground>
    </div>
  );
}

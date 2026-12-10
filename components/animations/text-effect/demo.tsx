import { TextEffect } from "./text-effect";

export default function Demo() {
  return (
    <div className="flex flex-col gap-4 text-center">
      <TextEffect per="char" preset="fade-in-blur" className="text-3xl font-bold">Welcome back!</TextEffect>
      <TextEffect per="word" preset="slide" delay={0.6} className="text-neutral-500">Your streak is safe for today.</TextEffect>
    </div>
  );
}

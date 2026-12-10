import { Magnetic } from "./magnetic";

export default function Demo() {
  return (
    <Magnetic intensity={0.4} range={140}>
      <button className="rounded-full bg-neutral-900 px-8 py-4 text-lg font-semibold text-white">Hover me</button>
    </Magnetic>
  );
}

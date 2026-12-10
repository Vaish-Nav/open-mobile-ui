import { Marquee } from "./marquee";

const words = ["Hola", "Bonjour", "Ciao", "Hallo", "Namaste", "Olá", "Konnichiwa", "Salaam"];

export default function Demo() {
  return (
    <div className="w-full overflow-hidden">
      <Marquee pauseOnHover>
        {words.map((w) => <span key={w} className="rounded-full bg-neutral-900 px-4 py-2 text-white">{w}</span>)}
      </Marquee>
      <Marquee reverse>
        {words.map((w) => <span key={w} className="rounded-full border px-4 py-2">{w}</span>)}
      </Marquee>
    </div>
  );
}

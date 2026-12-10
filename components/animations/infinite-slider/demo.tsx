import { InfiniteSlider } from "./infinite-slider";

const cards = ["🇪🇸 Spanish", "🇫🇷 French", "🇯🇵 Japanese", "🇩🇪 German", "🇮🇹 Italian", "🇰🇷 Korean"];

export default function Demo() {
  return (
    <InfiniteSlider gap={12} speed={40} className="w-full">
      {cards.map((c) => <div key={c} className="whitespace-nowrap rounded-2xl bg-white px-5 py-4 font-semibold shadow">{c}</div>)}
    </InfiniteSlider>
  );
}

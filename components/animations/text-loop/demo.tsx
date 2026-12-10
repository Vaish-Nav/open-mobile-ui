import { TextLoop } from "./text-loop";

export default function Demo() {
  return (
    <div className="text-3xl font-semibold">
      Learn{" "}
      <TextLoop className="text-violet-600" interval={1.6}>
        <span>Spanish</span>
        <span>French</span>
        <span>Japanese</span>
        <span>Hindi</span>
      </TextLoop>
    </div>
  );
}

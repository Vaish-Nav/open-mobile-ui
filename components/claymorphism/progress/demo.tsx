import { Progress } from "./progress";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Progress value={70} tone="mint" label="Daily goal" />
      <Progress value={35} tone="pink" label="Unit 3" />
      <Progress value={90} tone="yellow" label="Storage" />
    </div>
  );
}

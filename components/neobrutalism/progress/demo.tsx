import { Progress } from "./progress";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-5">
      <Progress value={66} />
      <Progress value={30} />
    </div>
  );
}

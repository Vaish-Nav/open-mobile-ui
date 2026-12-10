import { Badge } from "./badge";

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>New</Badge>
      <Badge variant="neutral">Beta</Badge>
      <Badge>12-day streak</Badge>
      <Badge variant="neutral">Pro</Badge>
    </div>
  );
}

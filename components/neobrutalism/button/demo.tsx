import { Button } from "./button";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Button size="lg">Get started</Button>
      <Button variant="neutral" size="lg">Browse courses</Button>
      <Button variant="reverse" size="lg">Invite a friend</Button>
    </div>
  );
}

import { Input } from "./input";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Input placeholder="Your name" />
      <Input type="email" placeholder="Email address" />
    </div>
  );
}

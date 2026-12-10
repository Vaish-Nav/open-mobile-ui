import { Switch } from "./switch";

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <label className="flex items-center justify-between font-heading">Reminders <Switch defaultChecked /></label>
      <label className="flex items-center justify-between font-heading">Sound effects <Switch /></label>
      <label className="flex items-center justify-between font-heading">Dark mode <Switch defaultChecked /></label>
    </div>
  );
}

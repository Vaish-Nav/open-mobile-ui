import { useState } from "react";
import { ToggleGroup } from "./toggle";

export default function Demo() {
  const [v, setV] = useState<string[]>(["sun"]);
  return (
    <ToggleGroup
      label="Weather"
      value={v}
      onChange={setV}
      tone="blue"
      options={[{ value: "sun", label: "Sun", icon: "sun" }, { value: "cloud", label: "Cloud", icon: "cloud" }, { value: "drop", label: "Rain", icon: "drop" }]}
    />
  );
}

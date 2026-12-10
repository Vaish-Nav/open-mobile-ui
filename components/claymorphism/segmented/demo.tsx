import { useState } from "react";
import { Segmented } from "./Segmented";

export default function Demo() {
  const [v, setV] = useState<"day" | "week" | "month">("week");
  return (
    <Segmented
      label="Range"
      value={v}
      onChange={setV}
      options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]}
    />
  );
}

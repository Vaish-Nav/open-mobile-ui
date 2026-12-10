import { useState } from "react";
import { MobileSnackbar } from "./MobileSnackbar";

export default function Demo() {
  const [n, setN] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <button className="rounded-full bg-white/15 px-4 py-2 text-sm text-white" onClick={() => setN(n + 1)}>Show snackbar</button>
      <MobileSnackbar key={n} message="Lesson saved for offline" variant="success" duration={600000} action={{ label: "Undo", onClick: () => {} }} />
    </div>
  );
}

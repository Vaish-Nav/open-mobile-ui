import { useEffect } from "react"
import { MobileToaster, toast } from "./Toaster"

export default function Demo() {
  useEffect(() => {
    const t1 = setTimeout(() => toast.success("Lesson saved", { description: "Available offline", duration: 600000 }), 200)
    const t2 = setTimeout(() => toast("Maya sent you a high five 👋", { duration: 600000 }), 500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  return (
    <div className="flex min-h-[420px] flex-col justify-end gap-3">
      <MobileToaster />
      <button className="w-full rounded-2xl bg-neutral-900 py-3 font-semibold text-white" onClick={() => toast.success("Saved!")}>Success toast</button>
      <button
        className="w-full rounded-2xl bg-neutral-100 py-3 font-semibold"
        onClick={() => toast.promise(new Promise((r) => setTimeout(r, 1500)), { loading: "Uploading…", success: "Uploaded", error: "Failed" })}
      >
        Promise toast
      </button>
    </div>
  )
}

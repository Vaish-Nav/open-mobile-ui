// Renders one component demo full-screen, with only its category's CSS loaded.
// URL: frame.html?c=<category>/<component>
import { StrictMode, Suspense, lazy } from "react"
import { createRoot } from "react-dom/client"
import { categories, demos } from "./catalog"

const styles = import.meta.glob("./styles/*.css")
const params = new URLSearchParams(location.search)
const [cat, id] = (params.get("c") ?? "playful-pop/chunky-button").split("/")
const meta = categories.find((c) => c.id === cat)
const fullscreen = id.startsWith("konsta-")

async function boot() {
  const prefix = id.split("-")[0]
  const special = `./styles/${cat}--${prefix}.css`
  await (styles[special] ?? styles[`./styles/${cat}.css`])()
  if (meta?.dark) document.documentElement.classList.add("dark")
  document.body.style.margin = "0"
  document.body.style.minHeight = "100vh"
  document.body.style.background = meta?.screen ?? "#fff"
  const Demo = lazy(demos[`../components/${cat}/${id}/demo.tsx`] as () => Promise<{ default: React.ComponentType }>)
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <div
        data-ready
        className={fullscreen ? "relative h-screen overflow-hidden" : "relative flex min-h-screen flex-col justify-center p-6"}
        style={{ transform: "translateZ(0)" }}
      >
        <Suspense fallback={null}>
          <Demo />
        </Suspense>
      </div>
    </StrictMode>,
  )
}
boot()

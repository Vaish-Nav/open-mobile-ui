// Renders every component demo in a 390×844 phone viewport and saves
// components/<category>/<component>/preview.png. Run `npm run build` first.
import { chromium } from "playwright"
import { createServer } from "vite"
import { readdirSync, existsSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const only = process.argv[2]
const server = await createServer({ configFile: join(root, "vite.config.ts"), server: { port: 5199 } })
await server.listen()
const base = "http://localhost:5199"

const targets = []
for (const cat of readdirSync(join(root, "components"))) {
  const dir = join(root, "components", cat)
  for (const id of readdirSync(dir)) {
    if (existsSync(join(dir, id, "demo.tsx")) && (!only || `${cat}/${id}`.includes(only))) targets.push([cat, id])
  }
}

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const failures = []
for (const [cat, id] of targets) {
  const page = await ctx.newPage()
  const errors = []
  page.on("pageerror", (e) => errors.push(e.message))
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
  await page.goto(`${base}/frame.html?c=${cat}/${id}`, { waitUntil: "networkidle" })
  await page.waitForSelector("[data-ready]", { timeout: 15000 }).catch(() => errors.push("never rendered"))
  await page.waitForTimeout(2600)
  await page.screenshot({ path: join(root, "components", cat, id, "preview.png") })
  if (errors.length) failures.push(`${cat}/${id}: ${errors.slice(0, 2).join(" | ")}`)
  console.log(errors.length ? "✗" : "✓", `${cat}/${id}`)
  await page.close()
}
await browser.close()
await server.close()
if (failures.length) console.log("\nErrors:\n" + failures.join("\n"))

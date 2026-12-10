// Builds docs/<category>.png (all previews of a category side by side) and docs/hero.png.
import sharp from "sharp"
import { readdirSync, existsSync, mkdirSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const W = 300, H = 650, GAP = 24
mkdirSync(join(root, "docs"), { recursive: true })

async function sheet(files, out, cols, bg = "#f6f6f4") {
  const rows = Math.ceil(files.length / cols)
  const width = cols * W + (cols + 1) * GAP, height = rows * H + (rows + 1) * GAP
  const layers = await Promise.all(files.map(async (f, i) => ({
    input: await sharp(f).resize(W, H).composite([{ input: Buffer.from(`<svg width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="28" fill="#fff"/></svg>`), blend: "dest-in" }]).png().toBuffer(),
    left: GAP + (i % cols) * (W + GAP),
    top: GAP + Math.floor(i / cols) * (H + GAP),
  })))
  await sharp({ create: { width, height, channels: 4, background: bg } }).composite(layers).png().toFile(out)
}

const cats = readdirSync(join(root, "components")).filter((c) => !c.startsWith("."))
for (const cat of cats) {
  const files = readdirSync(join(root, "components", cat)).map((id) => join(root, "components", cat, id, "preview.png")).filter(existsSync)
  if (files.length) await sheet(files, join(root, "docs", `${cat}.png`), Math.min(files.length, 6))
}
const pick = process.argv.slice(2)
if (pick.length) await sheet(pick.map((p) => join(root, "components", p, "preview.png")), join(root, "docs", "hero.png"), Math.ceil(pick.length / 2), "#111111")
console.log("done")

import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL(".", import.meta.url))

export default defineConfig({
  root: "playground",
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": root } },
  assetsInclude: ["**/*.riv"],
  server: { port: 5199, fs: { allow: [root] } },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: { input: { index: `${root}playground/index.html`, frame: `${root}playground/frame.html` } },
  },
})

import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plain Vite SPA: `vite build` emits static files to dist/.
// Deep links (e.g. /app) are handled client-side by React Router; on Vercel
// the rewrite in vercel.json serves index.html for any non-file path.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    dedupe: ["react", "react-dom"],
  },
  build: { outDir: "dist" },
});

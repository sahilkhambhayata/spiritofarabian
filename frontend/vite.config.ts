import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), viteSingleFile({ overrideConfig: { base: "/" } })],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    proxy: {
      "/uploads": {
        target: "http://localhost:1911",
        changeOrigin: true,
      },
      "/images": {
        target: "http://localhost:1911",
        changeOrigin: true,
      },
      "/api": {
        target: "http://localhost:1911",
        changeOrigin: true,
      },
    },
  },
});

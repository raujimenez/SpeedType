import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://raujimenez.github.io/SpeedType/
export default defineConfig({
  base: "/SpeedType/",
  plugins: [react()],
  build: { outDir: "build" }
});

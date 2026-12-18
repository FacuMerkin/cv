import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" → el build (dist/) funciona en cualquier hosting o subcarpeta.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});

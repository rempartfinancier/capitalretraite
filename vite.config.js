import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { pagesParesseuses } from "./scripts/vite-pages-paresseuses.mjs";

export default defineConfig({
  plugins: [pagesParesseuses(), react()],
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import babelEspaces from "./scripts/babel-espaces.mjs";

export default defineConfig(({ mode }) => ({
  plugins: [react(mode === "test" ? {} : { babel: { plugins: [babelEspaces] } })],
}));

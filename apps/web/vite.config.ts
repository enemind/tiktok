import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from /tiktok/ rather than the domain root.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/tiktok/" : "/",
  plugins: [react()]
});

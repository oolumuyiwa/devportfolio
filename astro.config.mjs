// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow. With a custom
// domain the base path is "/"; on <user>.github.io/devportfolio it is
// "/devportfolio".
// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || "/",
  vite: {
    plugins: [tailwindcss()],
  },
});

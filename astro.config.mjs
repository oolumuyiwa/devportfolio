// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow. With the custom
// domain (tomiwa.me) the base path is "/"; on <user>.github.io/devportfolio it
// is "/devportfolio". Local builds fall back to the custom domain.
// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || "https://tomiwa.me",
  base: process.env.BASE_PATH || "/",
  vite: {
    plugins: [tailwindcss()],
  },
});

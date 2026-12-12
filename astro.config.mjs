// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Update `site` to the final production URL before deploy.
export default defineConfig({
  site: "https://sergirivero.dev",
  // Astro 7 defaults to JSX-style whitespace stripping ('jsx'), which drops the
  // spaces between inline elements (e.g. "Role · Company · Year"). Keep the
  // HTML-aware compression from Astro 6.
  compressHTML: true,
  integrations: [sitemap()],
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    // Vite 8 minifies CSS with Lightning CSS, which drops vendor prefixes
    // (e.g. -webkit-backdrop-filter) for Astro's default `esnext` target.
    // Target the same browsers as Vite's defaults and Tailwind 4.
    build: {
      cssTarget: ["chrome111", "edge111", "firefox114", "safari16.4", "ios16.4"],
    },
  },
});

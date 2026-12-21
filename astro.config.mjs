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
  // Emit src/pages/es/404.astro as es/404.html (not es/404/index.html), so
  // static hosts that serve the nearest 404.html give Spanish visitors theirs.
  build: { format: "preserve" },
  trailingSlash: "always",
  integrations: [
    sitemap({
      // Link each page to its other-language version (hreflang alternates).
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } },
      // The share-card pages only exist for `pnpm og` to screenshot.
      filter: (page) => !new URL(page).pathname.startsWith("/og/"),
    }),
  ],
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

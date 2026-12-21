# Portfolio — Sergi Rivero Galán

Bilingual portfolio for a senior backend engineer. English lives at `/` and Spanish at `/es/`.

## Stack

- [Astro](https://astro.build) — static site framework
- [Tailwind CSS v4](https://tailwindcss.com) — styling (via `@tailwindcss/vite`)
- Native scrolling, CSS transitions and IntersectionObserver
- TypeScript — strict mode
- Atomic Design component architecture

## Requirements

- Node >=22.23.4 (CI uses Node 24)
- [pnpm](https://pnpm.io)

## Commands

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start dev server at `http://localhost:4321` |
| `pnpm build` | Build to `./dist` |
| `pnpm preview` | Preview the production build |
| `pnpm lint` | Type-check with `astro check` |
| `pnpm og` | Regenerate the share images `public/og.png` (English) and `public/og-es.png` (Spanish) from the site data |
| `pnpm cv` | Regenerate `public/Sergi_Rivero_CV.pdf` (English) and `public/Sergi_Rivero_CV_ES.pdf` (Spanish) from the printable CV |
| `pnpm exec playwright install chromium` | Install the test browser once |
| `pnpm test:e2e` | Test the current production build: static checks on `dist/` (SEO, links, language parity) and browser tests with Playwright and axe |

## Content and navigation

Edit shared project metadata, numbers and translations in `src/data/projects.ts`. Preserve the project slug for links such as `/es/#work-bohemi40`. Native links work without scripts. A thin bar tracks scroll progress. Edit the technical notes in `src/data/engineering.ts` and the interactive diagrams in `src/data/architecture.ts`. Company marks come from nextdigital.es, aireuropa.com, limit.es and clicktotravel.es.

Print the page or use the footer action to generate an A4 CV in the current language. It uses the same profile, work and skills as the site. `pnpm cv` saves the English version as `/Sergi_Rivero_CV.pdf`, so older links to that file keep working, and the Spanish one as `/Sergi_Rivero_CV_ES.pdf`.

Set `PUBLIC_UMAMI_WEBSITE_ID` at build time to enable Umami on the production domain. Optionally set `PUBLIC_UMAMI_SRC`. The hero action, project links, case openings and contact actions have separate events. Section views (`experience-view`, `project-view`, `contact-view`) count once per page after 750 ms in the observation area. Project events include the slug. Email copy counts successful writes.

## Structure

```
src/
  components/   atoms · molecules · organisms · templates
  data/         projects · experience · skills · links · site
  layouts/      BaseLayout.astro
  pages/        index.astro · 404.astro · es/ · og/
  styles/       global.css (design tokens via @theme)
  utils/        animations · navigation · interactions · seo · cn
```

## Deploy

Static output. Set the production URL in `astro.config.mjs` (`site`) before deploying to any static host (Cloudflare Pages, Vercel, Netlify).

Run `pnpm build && pnpm test:e2e` to test the build output and the site in a browser. The tests read `dist/`, so build first.

The Spanish 404 page builds to `es/404.html`. Hosts that serve the nearest `404.html` (Cloudflare Pages) use it automatically. Netlify needs this `_redirects` rule:

```
/es/*  /es/404.html  404
```

Vercel serves only the root `404.html`. On Coolify (static build, nginx), paste [`deploy/nginx.conf`](deploy/nginx.conf) into the application's Custom Nginx configuration.

### Pre-deploy checklist

- [ ] Update `site` in `astro.config.mjs` and `src/data/site.ts`
- [ ] Run `pnpm og` and `pnpm cv` after changing profile, work or skills, then `pnpm build` again so `dist/` holds the new files
- [ ] Run `pnpm lint && pnpm build && pnpm test:e2e`
- [ ] Verify Lighthouse ≥ 95 (Performance, Accessibility, Best Practices, SEO)
- [ ] Test keyboard navigation, focus states and `prefers-reduced-motion`

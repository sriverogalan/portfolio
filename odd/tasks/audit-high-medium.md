# audit-high-medium

Fix the high and medium findings (1–14) of the audit in `docs/auditoria-2026-12-19/hallazgos.md`.
Branch: `feat/audit-high-medium`. Delivery: feature-branch-chain (work-unit commits; no push/PR).

## Specs

Quoted verbatim from `docs/auditoria-2026-12-19/hallazgos.md` (the audit the user asked to implement).

- S1 — "**Los datos para buscadores dicen que sos dos personas distintas.** `src/utils/seo.ts:17-18` arma el ID de la persona con el home de cada idioma (`/#person` y `/es/#person`). **Arreglo:** armarlo siempre desde la raíz `/`."
- S2 — "**La imagen para compartir y el CV en PDF solo existen en inglés, y sus cifras están escritas a mano.** `BaseLayout.astro:21,31` usa el mismo `/og.png` para los dos idiomas. `scripts/build-og.mjs:17-21` repite "+60%", "+80%" y "Shipped" en vez de leerlos de `src/data/projects.ts`, así que pueden dejar de coincidir. **Arreglo:** generar `og.png` y `og-es.png` desde los datos y elegir la imagen según el idioma."
- S3 — "**Quien visita en español recibe un 404 en inglés.** `src/pages/404.astro:6-7` saca el idioma de la URL, que siempre es `/404`. **Arreglo:** una página `es/404` o un 404 bilingüe, configurando el hosting para usarla donde se pueda."
- S4 — "**Imágenes pesadas sin formatos modernos.** La imagen del hero (`HeroSection.astro:~37`, un JPG con `srcset` manual) y las capturas de proyectos (`ProjectSlide.astro:~128-136`, PNG) están en `public/`. No se generan versiones WebP ni AVIF porque no se usan las herramientas de imagen de Astro. Las capturas además tienen `sizes` sin `srcset`, así que ese `sizes` no hace nada. **Arreglo:** `<Picture>` de Astro con avif/webp y anchos reales."
- S5 — "**Fuentes sin preload.** `BaseLayout.astro:2-3` carga Geist y Geist Mono enteras sin preload, así que el texto puede parpadear o moverse al cargar. **Arreglo:** preload de Geist en latin, y cargar Geist Mono solo donde se usa (los números `.num`)."
- S6 — "**Analytics nombra la misma acción de dos maneras.** Un link de mail registra `"email-click"` (`ContactSection.astro:23`) y los otros `"mail-click"` (`Header.astro:94`, `Footer.astro:25`). **Arreglo:** un solo nombre, y distinguir el origen con `data-umami-event-from`."
- S7 — "**Faltan las alternativas por idioma en el sitemap.** `BaseLayout.astro:23` solo agrega hreflang en los homes, y `astro.config.mjs:13` llama a `sitemap()` sin la opción `i18n`. **Arreglo:** pasarle `i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } }` a `sitemap()`."
- S8 — "**El "trabajo actual" se decide buscando texto en dos lugares.** `ExperienceItem.astro:11` busca `(Present|Presente)$` y `seo.ts:19` busca `/Present/`. Hoy funciona porque "Presente" contiene "Present", pero es casualidad. **Arreglo:** un campo `current: boolean` en `Experience`."
- S9 — "**El caso de estudio elige su diagrama comparando una etiqueta traducida.** `ProjectSlide.astro:~108` compara `beat.label === t("caseStudy.approach")`. Además, el chequeo `beats.length > 0` es redundante: el `<details>` que lo contiene ya lo verifica. **Arreglo:** darle una `key` a cada paso y comparar por esa key."
- S10 — "**El proyecto del hero está escrito a mano.** "Better Screenshoot" y `#work-better-screenshoot` están fijos en `HeroSection.astro:~46-49`. **Arreglo:** leerlos de `getProjects()`, por ejemplo con un flag `highlight`."
- S11 — "**La animación de apertura del menú mobile nunca se ve.** `mobile-menu.ts:11-12` quita `hidden` y pone `data-open` en el mismo instante. Como `global.css` define `[hidden]{display:none!important}`, no hay estado inicial desde el que animar. **Arreglo:** `@starting-style`, o poner `data-open` en el frame siguiente."
- S12 — "**El mensaje de la consola manda al navegador todos los textos del sitio.** `utils/interactions/console.ts:1` importa `getSite` en el JS del cliente, y eso arrastra los textos de los dos idiomas. **Arreglo:** pasar `shortName`, `role` y `email` por atributos `data-*`."
- S13 — "**Huecos en tests y CI.** `tests/portfolio.test.mjs` no prueba el 404, el canonical, los hreflang, el JSON-LD, el sitemap ni `robots.txt`. No hay chequeo de accesibilidad (axe), de links rotos ni Lighthouse. Nada verifica que los datos en inglés y en español tengan las mismas entradas (`experience`, `architecture`, `engineering`). `check.yml:2` corre en `push` y en `pull_request`, así que cada PR corre dos veces, y no hay `concurrency` para cancelar corridas viejas. `og.png` y el CV en PDF pueden quedar desactualizados sin que nada falle. Los tests exigen Chrome instalado (`channel: 'chrome'`, en `tests/portfolio.test.mjs:10`); conviene usar el Chromium que trae Playwright."
- S14 — "**Higiene del repo.** `.preview/shot2.mjs` y `.preview/work.png` están trackeados: son un script de capturas puntual que apunta a `localhost:4322`. Tampoco se ignoran `.impeccable/` ni `.atl/`; solo `.impeccable/tmp/`. **Arreglo:** agregarlos a `.gitignore` y sacarlos con `git rm --cached`."

- S15 — "**Código muerto y piezas sin uso.** - `src/utils/cn.ts`: nadie lo importa. - `.section-pad`, `.panel` y `.dot-list` en `global.css` (líneas 122, 138 y 216): sin uso. - `SiteMeta.locale` (`site.ts:13`) y `languages` (`ui.ts:1`): sin uso. - `data-slide` y `data-slide-label`: aparecen en 6 componentes, pero ningún script los lee. - Los IDs `work-lead` y `slide-*` (`SelectedWorkSection.astro:17`): nada enlaza a ellos. - Iconos: solo se usan las dos flechas. `github`, `linkedin`, `mail`, `download` y `external` de `Icon.astro` y `src/icons` no se usan. - Alias de `tsconfig.json`: ninguno se usa, y `@motion/*` apunta a una carpeta que no existe. - `sharp`: parece sin uso mientras no se usen las herramientas de imagen de Astro. - El script `start` repite a `dev`."
- S16 — "**Iconos inconsistentes.** `Icon.astro` dice que los iconos se copian al repo "for reliable bundling", pero `SkillIcon.astro:2-17` importa de `@tabler/icons` directamente, con variables `icon0`…`icon11`. Además, "Vite" reutiliza el icono del hexágono. **Arreglo:** elegir un solo enfoque y usar nombres reales."
- S17 — "**La URL del sitio está en tres lugares:** `astro.config.mjs`, `site.ts` (`url`) y `robots.txt`. **Arreglo:** usar `Astro.site` / `import.meta.env.SITE` y generar `robots.txt`."
- S18 — "**El idioma está tipado como `string`** en todo `data/*`. **Arreglo:** exportar `type Lang = keyof typeof ui` y usarlo en todos lados."
- S19 — "**Detalles de accesibilidad.** - "About" es un `div` con `role="region"` y sin título (`AboutSection.astro:10`), y `section#about` no tiene nombre accesible. - El link activo del menú usa `aria-current="true"` (`header.ts:~26`); `"location"` es más preciso. - El switch ES/EN no tiene atributo `lang` (`Header.astro:~48`). - Engineering es la única sección sin `data-slide` (`EngineeringSection.astro:7`). - El contraste está bien: el gris `#7d828a` sobre `#08090a` da unos 5.1:1 según el cálculo."
- S20 — "**Los números parpadean al hacer scroll.** `initCounters`, en `reveals.ts`, muestra el valor final hasta que arranca el contador y después salta a 0. **Arreglo:** poner el valor inicial apenas se configura el contador."
- S21 — "**El año del footer queda fijo al momento del build** (`Footer.astro:9`)."
- S22 — "**README y `package.json`.** - El archivo se llama `README.MD`; lo habitual es `README.md`. - El README pide Node ≥22.23.4, pero `package.json` no tiene `engines` para exigirlo. - La sección de estructura del README lista solo `index.astro` dentro de `pages/`."
- S23 — Review advisory follow-ups (review-912e4a282f399ad4): "A cheap static assertion on the built og/en and og/es HTML would prove this, for example that each card has one .fig entry per featured project impact and that the figures match the home page." and "escaping them, or comparing extracted attribute values exactly, would make the test fail only on the intended mismatch."

- S24 — Coolify (user, 2026-12-20): enable the HTTP healthcheck; create a "pre" environment that deploys the `develop` branch on Coolify's sslip.io domain "to see it before anything"; after PR #6 merges, paste `deploy/nginx.conf` and redeploy. User: "usa la skill de orca y orca para hacerlo, pero puedes modificar sabes? con el computer use".

## Tasks

- [x] T1 — S14 — inline — repo hygiene — commit: 8bb0e55
- [x] T2 — S1, S7, S3 — inline — SEO: one Person id, sitemap i18n, Spanish 404 — commit: 941368d
- [x] T3 — S6, S8, S9, S10 — inline — data-driven current job, case beats, hero project, analytics name — commit: bfc241a
- [x] T4 — S11, S12 — inline — mobile menu animation, console data attributes — commit: f760d2f
- [x] T5 — S4, S5 — inline — Astro `<Picture>` and font loading — commit: 5367c89
- [x] T6 — S2 — gentle-ai-worker — per-language OG images and CV PDFs from data — commit: 3f38881
- [x] T7 — S13 — inline + gentle-ai-worker — tests for SEO/404/sitemap/robots/data parity/a11y, CI triggers — commits: b38981d, 0bd003d
- [x] T8 — S15-S23 — inline (two workers stalled before editing) — low-priority findings and review test follow-ups — commits: 58ee8a0, 6831801, fb479f6
- [x] T9 — S24 (nginx part pending merge) — gentle-ai-worker (orca computer use) — Coolify healthcheck + pre environment (nginx after merge) — commit: none (server config)
- [x] T10 — S24 (nginx remainder) — gentle-ai-worker (orca computer use) — Spanish 404 nginx config on pre and prod — commit: none (server config)

## Log

- L1 — User (2026-12-20): "puedes empezar el bloque de prioridad. alta y media y no pares hasta tener ambos" (after listing the audit findings: alta = 1–4, media = 5–14).
- L2 — No human can answer questions in this session: delivery mode `feature-branch-chain` chosen automatically; branch `feat/audit-high-medium` created from `develop`.
- L3 — `docs/` is gitignored, so the audit stays local; this document lives in `odd/tasks/`.
- L4 — S1 evidence: a RED test passed on the base: `absoluteUrl("/", lang)` resolves against `site.url`, so both languages already emitted `https://sergirivero.dev/#person`. The audit finding was a false positive; `tests/build.test.mjs` now pins it.
- L5 — S3 decision: `build.format: "preserve"` + `trailingSlash: "always"` so `src/pages/es/404.astro` builds to `es/404.html` (Cloudflare Pages serves the nearest 404.html) while URLs keep the trailing slash in canonical and sitemap. Netlify/Vercel need host config (documented in README in T7).
- L6 — e2e needs Playwright Chromium rev 1259; installed under `$TMPDIR/pw-browsers` (PLAYWRIGHT_BROWSERS_PATH) to avoid writing outside the project.
- L7 — S6: print-only CV mail link is excluded from the analytics rule (never clicked on screen).
- L8 — T6 done by gentle-ai-worker (context backstop). OG card is `src/pages/og/[lang]/index.astro` (noindex, filtered from the sitemap); `pnpm og` builds then screenshots. Stack line now reads "Java · Spring Boot" (from `hero.stack`).
- L9 — T7 CI part committed alone as `b38981d` (risk item 5); native review consent relayed to the user, pending answer.
- L10 — T7 tests pinned existing behaviour (no RED); full suite 29/29, lint 0 errors. Not done by decision: Lighthouse, and stale og.png/CV detection (OS-dependent rendering makes a CI pixel diff unreliable).
- L11 — User (2026-12-20): "haz el commit y seguirlo todo en esta PR , ahora mismo uso coolify ... podriamos seguir con la prioridad baja pero antes quiero ver que arranca, arranca dev tambien". PR #6 opened (feat/audit-high-medium → develop); dev and preview verified running; CI green on 57c72f6. Low priority (S15–S22) added as T8 in the same PR.
- L12 — Coolify: static build, publish /dist, default nginx. `deploy/nginx.conf` (57c72f6) must be pasted only after merge (current prod has no es/404.html).
- L13 — User chose healthcheck + nginx-after-merge; instead of per-PR previews: "lo de la preview podemos hacer que develop sea pre y que apunte a otra para verlo antes de nada"; domain: sslip.io. GUI note: actions only land with --restore-window (window on another Space); one coordinate click opened Builder selection by mistake (closed, unchanged).
- L14 — T9 done (except nginx after merge): prod deploys `main` (auto-deploy on push), Railpack static nginx:alpine; prod healthcheck GET localhost:80/ → 200 enabled, pending next prod deploy (not redeployed). Pre env "pre" = clone app fcyz1ytlkxiloutkf763q2jd on branch develop, http://fcyz1ytlkxiloutkf763q2jd.45.134.39.142.sslip.io, auto-deploy on push to develop, healthy, / and /es/ 200.
- L15 — T8 done inline after two worker stalls (no edits). `languages` kept (used by OG route); `sharp` kept (Picture). data-slide/data-slide-label removed as unread (S19 Engineering item moot). RED observed for S17, S19, S20, S21; S23 og-image exact compare pinned existing behaviour. lint 0 errors, 35/35, home screenshots identical vs 57c72f6 at 1366/390 en+es (reduced motion).
- L16 — User (2026-12-21): "creo que la puedes pasar a develop y pasarlo a main". PR #6 merged into develop (422f970); pre redeployed and verified; PR #7 develop→main merged (9292d66), prod auto-deploying.
- L17 — T10 done: Coolify "Generate Default" asks for the account password, so the base config was read from the running container (/etc/nginx/conf.d/default.conf) instead. Saved on pre then prod, both redeployed healthy; prod /es/no-existe/ → 404 "Esta página se ha perdido", /no-existe/ → 404 "This page wandered off". Prod healthcheck now active. `deploy/nginx.conf` synced to the deployed text. Feature closed.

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

## Tasks

- [ ] T1 — S14 — inline — repo hygiene — commit: —
- [ ] T2 — S1, S7, S3 — inline — SEO: one Person id, sitemap i18n, Spanish 404 — commit: —
- [ ] T3 — S6, S8, S9, S10 — inline — data-driven current job, case beats, hero project, analytics name — commit: —
- [ ] T4 — S11, S12 — inline — mobile menu animation, console data attributes — commit: —
- [ ] T5 — S4, S5 — inline — Astro `<Picture>` and font loading — commit: —
- [ ] T6 — S2 — inline — per-language OG images and CV PDFs from data — commit: —
- [ ] T7 — S13 — inline — tests for SEO/404/sitemap/robots/data parity/a11y, CI triggers — commit: —

## Log

- L1 — User (2026-12-20): "puedes empezar el bloque de prioridad. alta y media y no pares hasta tener ambos" (after listing the audit findings: alta = 1–4, media = 5–14).
- L2 — No human can answer questions in this session: delivery mode `feature-branch-chain` chosen automatically; branch `feat/audit-high-medium` created from `develop`.
- L3 — `docs/` is gitignored, so the audit stays local; this document lives in `odd/tasks/`.

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function onSlideShown(el: HTMLElement, play: () => void): void {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      play();
    },
    { threshold: 0.45 },
  );
  observer.observe(el);
}

/** About: when its slide is shown, the paragraph brightens word by word. */
function initReadAlong(): void {
  const block = document.querySelector<HTMLElement>("[data-read-along]");
  if (!block) return;
  const words = Array.from(block.querySelectorAll<HTMLElement>("[data-read-word]"));
  if (!words.length || reduceMotion()) return;

  words.forEach((w, i) => w.style.setProperty("--w", String(i)));
  block.setAttribute("data-read-active", "");
  onSlideShown(block, () => block.setAttribute("data-read-done", ""));
}

function initCounters(): void {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
  if (!els.length || reduceMotion()) return;
  els.forEach((el) => {
    const to = Number(el.dataset.count ?? 0);
    const pre = el.dataset.countPrefix ?? "";
    const suf = el.dataset.countSuffix ?? "";
    // Start from zero right away; the final value stays in the HTML for no-JS.
    el.textContent = `${pre}0${suf}`;

    onSlideShown(el, () => {
      const start = performance.now();
      const dur = 1100;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = `${pre}${Math.round(to * eased)}${suf}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });
}

function initLiveDots(): void {
  const dots = document.querySelectorAll<HTMLElement>("[data-live-dot]");
  if (!dots.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.toggleAttribute("data-visible", e.isIntersecting));
  });
  dots.forEach((d) => observer.observe(d));
}


export function initReveals() {
  if (!("IntersectionObserver" in window) || reduceMotion()) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add("is-in");
    }
  });
  document.querySelectorAll("[data-reveal], [data-unmask]").forEach(el => observer.observe(el));
  initReadAlong();
  initCounters();
  initLiveDots();
}

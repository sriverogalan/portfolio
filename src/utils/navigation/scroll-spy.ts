import { initHeader } from "./header";

export function initNavigation() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-spy]"));
  if (!sections.length) return;
  const setActive = initHeader();
  const firstProject = document.querySelector("[data-project]");
  const header = document.querySelector<HTMLElement>("[data-header]")!;
  const language = document.querySelector<HTMLAnchorElement>("[data-lang-switch]")!;
  const progress = document.querySelector<HTMLElement>("[data-deck-progress]")!;
  let current = -1;
  let frame = 0;
  let timer = 0;

  function update() {
    frame = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    const bottom = scrollY >= max - 2;
    const marker = Math.max(90, innerHeight * 0.35);
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= marker) index = i;
    });
    // The last two anchors can share the same scroll position.
    if (bottom) index = sections.length - (location.hash === "#about" ? 2 : 1);
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.toggleAttribute("data-scrolled", scrollY > 8);
    if (index === current) return;
    current = index;
    const section = sections[index];
    setActive?.(section.dataset.spy!);
    language.hash = index ? section.id : "";
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener("scroll", () => {
    schedule();
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const section = sections[current];
      const hash = current ? "#" + section.id : "";
      if (location.hash !== hash && !(location.hash === "#work" && section === firstProject)) {
        history.replaceState(history.state, "", location.pathname + location.search + hash);
      }
    }, 220);
  }, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  window.addEventListener("pageshow", schedule);
  update();
}

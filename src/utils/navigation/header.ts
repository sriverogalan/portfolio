export function initHeader() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const indicator = nav?.querySelector<HTMLElement>("[data-nav-indicator]");
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
  if (!links.length) return;

  const moveIndicator = (link: HTMLElement | null) => {
    if (!nav || !indicator) return;
    if (!link || !nav.contains(link)) {
      indicator.style.opacity = "0";
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    indicator.style.width = `${r.width}px`;
    indicator.style.transform = `translateX(${r.left - navRect.left}px)`;
    indicator.style.opacity = "1";
  };

  let activeId = "";
  const setActive = (id: string) => {
    if (id === activeId) return;
    activeId = id;
    let desktopActive: HTMLElement | null = null;
    links.forEach((link) => {
      const on = link.getAttribute("href") === id;
      link.toggleAttribute("data-active", on);
      if (on) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
      if (on && nav?.contains(link)) desktopActive = link;
    });
    moveIndicator(desktopActive);
  };
  // Hover preview: the indicator follows the pointer, then returns.
  if (nav && indicator) {
    links
      .filter((l) => nav.contains(l))
      .forEach((link) => {
        link.addEventListener("pointerenter", () => moveIndicator(link));
      });
    nav.addEventListener("pointerleave", () => {
      const current = links.find((l) => nav.contains(l) && l.getAttribute("href") === activeId) ?? null;
      moveIndicator(current);
    });
    window.addEventListener("resize", () => {
      const id = activeId;
      activeId = "";
      setActive(id);
    }, { passive: true });
  }
  return setActive;
}

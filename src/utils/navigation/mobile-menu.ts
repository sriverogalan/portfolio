export function initMobileMenu() {
  const toggle = document.querySelector<HTMLButtonElement>("[data-mobile-menu-toggle]");
  const nav = document.querySelector<HTMLElement>("[data-mobile-nav]");
  if (!toggle || !nav) return;
  const links = Array.from(nav.querySelectorAll("a"));
  const background = document.querySelectorAll<HTMLElement>("main, footer, body > a, header > div a");
  const setOpen = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? "");
    nav.hidden = !open;
    // Lay out the closed state first; otherwise un-hiding and opening in the
    // same frame skips the opening transition.
    if (open) void nav.offsetHeight;
    nav.toggleAttribute("data-open", open);
    document.body.classList.toggle("overflow-hidden", open);
    background.forEach(el => el.inert = open);
    if (open) links[0]?.focus();
    else toggle.focus({ preventScroll: true });
  };
  toggle.addEventListener("click", () => setOpen(Boolean(nav.hidden)));
  links.forEach(link => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", event => {
    if (nav.hidden) return;
    if (event.key === "Escape") setOpen(false);
    if (event.key !== "Tab") return;
    const last = links[links.length - 1];
    if (event.shiftKey && document.activeElement === toggle) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      toggle.focus();
    }
  });
  matchMedia("(min-width: 1024px)").addEventListener("change", () => {
    if (!nav.hidden) setOpen(false);
  });
  toggle.hidden = false;
  document.querySelector("[data-mobile-fallback]")?.remove();
}

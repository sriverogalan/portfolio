import { initNavigation } from "./navigation/scroll-spy";
import { initMobileMenu } from "./navigation/mobile-menu";
import { initAnalytics } from "./interactions/analytics";
import { initCopy } from "./interactions/clipboard";
import { greetConsole } from "./interactions/console";
import { initReveals } from "./animations/reveals";

export function initSite() {
  greetConsole();
  initMobileMenu();
  initNavigation();
  initCopy();
  document.querySelectorAll<HTMLElement>("[data-print]").forEach(print => {
    print.hidden = false;
    print.querySelector("button")?.addEventListener("click", () => window.print());
  });
  initReveals();
  initAnalytics();
  // The build year is only a fallback; show the visitor's current year.
  document.querySelectorAll<HTMLElement>("[data-year]").forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });
}

import { initNavigation } from "./navigation/scroll-spy";
import { initMobileMenu } from "./navigation/mobile-menu";
import { initAnalytics } from "./interactions/analytics";
import { initCopy } from "./interactions/clipboard";
import { initReveals } from "./animations/reveals";

export function initSite() {
  initMobileMenu();
  initNavigation();
  initCopy();
  document.querySelectorAll<HTMLElement>("[data-print]").forEach(print => {
    print.hidden = false;
    print.querySelector("button")?.addEventListener("click", () => window.print());
  });
  initReveals();
  initAnalytics();
}

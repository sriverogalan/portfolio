import { track } from "./analytics";

export function initCopy() {
  const button = document.querySelector<HTMLButtonElement>("[data-copy]");
  const error = document.querySelector<HTMLElement>("[data-copy-error]");
  if (!button || !error || !navigator.clipboard?.writeText) return;
  const live = button.querySelector<HTMLElement>("[data-copy-live]")!;
  let timer = 0;
  button.addEventListener("click", async () => {
    error.textContent = "";
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
    } catch {
      error.textContent = button.dataset.failed!;
      return;
    }
    button.setAttribute("data-copied", "");
    live.textContent = button.dataset.copiedLabel!;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.removeAttribute("data-copied");
      live.textContent = "";
    }, 1800);
    track("email-copy");
  });
  button.hidden = false;
}

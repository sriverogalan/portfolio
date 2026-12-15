export function track(event: string, project?: string) {
  const analytics = (window as Window & { umami?: { track: (name: string, data?: { project: string }) => void } }).umami;
  analytics?.track(event, project ? { project } : undefined);
}

export function initAnalytics() {
  document.querySelectorAll<HTMLDetailsElement>("[data-case]").forEach(el => {
    el.addEventListener("toggle", () => {
      if (el.open) track("project-case-open", el.dataset.case);
    });
  });
  if (!("IntersectionObserver" in window)) return;
  // Count a view only if the section stays visible through a short dwell.
  const pending = new Map<Element, number>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      clearTimeout(pending.get(el));
      pending.delete(el);
      if (!entry.isIntersecting) continue;
      pending.set(el, window.setTimeout(() => {
        pending.delete(el);
        observer.unobserve(el);
        track(el.dataset.project ? "project-view" : el.id + "-view", el.dataset.project);
      }, 750));
    }
  }, { rootMargin: "-15% 0px -15% 0px" });
  document.querySelectorAll("[data-project], #experience, #contact").forEach(el => observer.observe(el));
}

/**
 * Motion and interface behaviour for the portfolio.
 *
 * Motion grammar:
 * - One quiet reveal for section heads and work frames, played once.
 * - Scroll-linked progress only where scroll carries meaning
 *   (the method rail, the about paragraph being read).
 * - Microinteractions for feedback (nav indicator, copy email).
 */

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------- reveals */

function initReveals(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-unmask]"));
  if (!targets.length) return;

  // Siblings revealed as a list get a short, capped stagger.
  const groups = new Map<Element, HTMLElement[]>();
  for (const el of targets) {
    if (!el.hasAttribute("data-reveal")) continue;
    const parent = el.parentElement;
    if (!parent) continue;
    const list = groups.get(parent) ?? [];
    list.push(el);
    groups.set(parent, list);
  }
  groups.forEach((list) => {
    list.forEach((el, i) => el.style.setProperty("--reveal-delay", `${Math.min(i, 4) * 70}ms`));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
  );

  targets.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------- scroll-linked progress */

type ScrollJob = () => void;
const scrollJobs: ScrollJob[] = [];
let ticking = false;

function onScrollFrame(): void {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    scrollJobs.forEach((job) => job());
  });
}


/** Runs `play` once when the element fills most of the screen (its slide is shown). */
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

/** Method rail: when its slide is shown, the line draws and the steps light in turn. */
function initProcessRail(): void {
  const rail = document.querySelector<HTMLElement>("[data-process]");
  if (!rail) return;
  const steps = Array.from(rail.querySelectorAll<HTMLElement>("[data-step]"));

  if (reduceMotion()) {
    rail.style.setProperty("--progress", "1");
    steps.forEach((s) => s.setAttribute("data-lit", ""));
    return;
  }

  rail.setAttribute("data-armed", "");
  onSlideShown(rail, () => {
    rail.style.setProperty("--progress", "1");
    steps.forEach((step, i) => window.setTimeout(() => step.setAttribute("data-lit", ""), 120 + i * 360));
  });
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

/* --------------------------------------------------------------- interface */

/** Header surface on scroll, scroll-spy and the sliding nav indicator. */
let setNavActive: (id: string) => void = () => {};

function initHeader(): void {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (header) {
    scrollJobs.push(() => header.toggleAttribute("data-scrolled", window.scrollY > 8));
  }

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
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
      if (on && nav?.contains(link)) desktopActive = link;
    });
    moveIndicator(desktopActive);
  };
  setNavActive = setActive;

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
}

/* ------------------------------------------------------------------ deck */

const isTypingTarget = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/**
 * The page as a slide deck.
 * Large screens: slides stack (each sticky; the next one slides over the last,
 * which sinks back and dims), arrow keys and the HUD move a whole slide, and
 * snapping lands on slide starts. Small screens: plain vertical slides with the
 * projects as a sideways swipe.
 */
function initDeck(): void {
  const root = document.documentElement;
  const main = document.querySelector<HTMLElement>("[data-deck]");
  if (!main) return;

  const progress = document.querySelector<HTMLElement>("[data-deck-progress]");
  const hud = document.querySelector<HTMLElement>("[data-deck-hud]");
  const hudIndex = document.querySelector<HTMLElement>("[data-deck-index]");
  const hudTotal = document.querySelector<HTMLElement>("[data-deck-total]");
  const hudLabel = document.querySelector<HTMLElement>("[data-deck-label]");
  const prevBtn = document.querySelector<HTMLButtonElement>("[data-deck-prev]");
  const nextBtn = document.querySelector<HTMLButtonElement>("[data-deck-next]");
  const footer = document.querySelector<HTMLElement>("footer");
  const deckQuery = window.matchMedia("(min-width: 1024px) and (min-height: 600px)");

  let slides: HTMLElement[] = [];
  let tops: number[] = [];
  let heights: number[] = [];
  let deckOn = false;
  let current = -1;

  const pad = (n: number) => String(n).padStart(2, "0");

  const measure = () => {
    deckOn = deckQuery.matches;
    root.toggleAttribute("data-deck-on", deckOn);
    root.toggleAttribute("data-deck-stack", deckOn && !reduceMotion());

    slides = Array.from(document.querySelectorAll<HTMLElement>("[data-slide]")).filter((el) => {
      if (!el.getClientRects().length) return false;
      // Phones: the sideways project cards are not vertical slides.
      return deckOn || !el.closest("[data-work-track]");
    });
    if (!deckOn) {
      const work = document.querySelector<HTMLElement>("[data-work]");
      if (work) {
        const after = slides.findIndex((el) => work.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
        slides.splice(after === -1 ? slides.length : after, 0, work);
      }
    }

    heights = slides.map((el) => el.offsetHeight);
    const vh = window.innerHeight;
    if (deckOn) {
      // Sticky slides: layout tops are the running sum of heights.
      const start = main.getBoundingClientRect().top + window.scrollY;
      let acc = start;
      tops = heights.map((h) => {
        const top = acc;
        acc += h;
        return top;
      });
      slides.forEach((el, i) => el.style.setProperty("--stick", `${Math.min(0, vh - heights[i])}px`));
    } else {
      tops = slides.map((el) => el.getBoundingClientRect().top + window.scrollY);
      slides.forEach((el) => {
        el.style.removeProperty("--stick");
        el.style.removeProperty("--cover");
      });
    }

    if (hudTotal) hudTotal.textContent = pad(slides.length);
    current = -1;
    frame();
  };

  const indexAt = (y: number) => {
    const probe = y + window.innerHeight * 0.5;
    let idx = 0;
    tops.forEach((top, i) => {
      if (top <= probe) idx = i;
    });
    return idx;
  };

  const frame = () => {
    if (!slides.length) return;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;

    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;

    if (root.hasAttribute("data-deck-stack")) {
      slides.forEach((el, i) => {
        const next = tops[i + 1];
        const cover = next === undefined ? 0 : Math.min(1, Math.max(0, (vh - (next - y)) / vh));
        el.style.setProperty("--cover", cover.toFixed(3));
      });
    }

    const idx = indexAt(y);
    if (idx !== current) {
      current = idx;
      const slide = slides[idx];
      if (hudIndex) hudIndex.textContent = pad(idx + 1);
      if (hudLabel) {
        const sub = slide.dataset.slideSub;
        hudLabel.textContent = sub ? `${slide.dataset.slideLabel ?? ""} · ${sub}` : slide.dataset.slideLabel ?? "";
      }
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx === slides.length - 1;
      setNavActive(slide.dataset.spy ?? "");
    }

    if (hud && footer) hud.toggleAttribute("data-away", footer.getBoundingClientRect().top < vh - 40);
  };

  // The deck glides with a critically damped spring that chases its target.
  // A new target mid-glide keeps the current speed, so moves chain without
  // stopping, restarting or overshooting. Native smooth scrolling can't retarget.
  const OMEGA = 11; // stiffness: about 0.45s to settle
  let glideRaf = 0;
  let gliding = false;
  let glideTarget = 0;
  let glidePos = 0;
  let glideVel = 0;
  let glideLast = 0;
  const stopGlide = () => {
    cancelAnimationFrame(glideRaf);
    gliding = false;
    glideVel = 0;
  };
  const tick = (now: number) => {
    let dt = Math.min(0.05, (now - glideLast) / 1000);
    glideLast = now;
    // Small fixed steps keep the spring stable at any frame rate.
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      const acc = -OMEGA * OMEGA * (glidePos - glideTarget) - 2 * OMEGA * glideVel;
      glideVel += acc * h;
      glidePos += glideVel * h;
      dt -= h;
    }
    if (Math.abs(glidePos - glideTarget) < 3 && Math.abs(glideVel) < 60) {
      window.scrollTo({ top: glideTarget, behavior: "instant" });
      stopGlide();
      return;
    }
    window.scrollTo({ top: glidePos, behavior: "instant" });
    glideRaf = requestAnimationFrame(tick);
  };
  const glideTo = (target: number) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    glideTarget = Math.max(0, Math.min(max, target));
    if (reduceMotion()) {
      stopGlide();
      window.scrollTo({ top: glideTarget, behavior: "instant" });
      return;
    }
    if (gliding) return; // already running: it simply chases the new target
    glidePos = window.scrollY;
    glideVel = 0;
    if (Math.abs(glideTarget - glidePos) < 1) return;
    gliding = true;
    glideLast = performance.now();
    glideRaf = requestAnimationFrame(tick);
  };
  window.addEventListener("pointerdown", stopGlide, { passive: true });
  window.addEventListener("touchstart", stopGlide, { passive: true });

  const goTo = (i: number) => {
    const idx = Math.max(0, Math.min(slides.length - 1, i));
    glideTo(tops[idx]);
  };

  // Where the deck is, or where it is already heading, so quick repeats chain.
  const here = () => (gliding ? glideTarget : window.scrollY);

  const step = (dir: 1 | -1) => {
    const y = here();
    const vh = window.innerHeight;
    const i = indexAt(y);
    const top = tops[i];
    const h = heights[i];
    if (dir === 1) {
      // A slide taller than the screen reads to its end before moving on.
      if (y + vh < top + h - 4) return false;
      goTo(i + 1);
    } else {
      if (h > vh + 4 && y > top + 4) return false;
      goTo(y > top + 4 ? i : i - 1);
    }
    return true;
  };

  // Resting ranges: each slide from its top until its end meets the bottom
  // of the screen (tall slides read freely), plus the page end (footer).
  const restRanges = (): [number, number][] => {
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const rests: [number, number][] = slides.map((_, i) => [tops[i], Math.min(max, tops[i] + Math.max(0, heights[i] - vh))]);
    rests.push([max, max]);
    return rests;
  };

  /** Where one move in `dir` from `y` lands, or null when the page may scroll freely. */
  const nextStop = (y: number, dir: 1 | -1): number | null => {
    const rests = restRanges();
    for (let i = 0; i < rests.length; i++) {
      const [a, b] = rests[i];
      if (y >= a - 2 && y <= b + 2) {
        // Inside a tall slide with room left: let it scroll naturally.
        if (dir === 1 && y < b - 2) return null;
        if (dir === -1 && y > a + 2) return null;
        const n = rests[i + dir];
        return n ? (dir === 1 ? n[0] : n[1]) : null;
      }
      const next = rests[i + 1];
      if (next && y > b && y < next[0]) return dir === 1 ? next[0] : b;
    }
    return null;
  };

  // Wheel and trackpad: one gesture moves one slide, straight away. Trackpad
  // inertia keeps sending wheel events after the move starts; those are
  // swallowed until a new gesture begins (a pause, or a fresh, stronger swipe).
  // A new gesture mid-glide retargets it from where it is heading.
  let locked = false;
  let lastWheel = 0;
  let peakAbs = 0;
  let troughAbs = 0;
  let intent = 0;
  const INTENT_PX = 12;
  window.addEventListener(
    "wheel",
    (e) => {
      if (!deckOn || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const abs = Math.abs(e.deltaY);
      const quiet = now - lastWheel > 120;
      // A fresh swipe during inertia: the deltas had faded well below their
      // peak, then climb clearly back up from that low point.
      const freshSwipe = abs > 12 && troughAbs < peakAbs * 0.5 && abs > troughAbs * 2.5;
      if (quiet) intent = 0;
      lastWheel = now;
      if (quiet || freshSwipe || abs > peakAbs) {
        peakAbs = abs;
        troughAbs = abs;
      } else {
        troughAbs = Math.min(troughAbs, abs);
      }
      if (locked && (quiet || freshSwipe)) locked = false;
      e.preventDefault();
      if (locked) return;

      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      const base = here();
      const stop = nextStop(base, dir);
      if (stop === null) {
        // Inside a tall slide: scroll smoothly, but never past its end.
        const room = restRanges().find(([a, b]) => base >= a - 2 && base <= b + 2);
        if (room) glideTo(Math.max(room[0], Math.min(room[1], base + e.deltaY)));
        return;
      }
      // A brush of the trackpad is not a request to move on.
      intent = Math.sign(intent) === dir ? intent + e.deltaY : e.deltaY;
      if (Math.abs(intent) < INTENT_PX) return;
      intent = 0;
      locked = true;
      glideTo(stop);
    },
    { passive: false },
  );

  // Scrollbar drags and touch: if a scroll stops between two slides, finish it
  // towards wherever it was heading.
  let settledY = window.scrollY;
  let settleTimer = 0;
  const settle = () => {
    if (!deckOn || gliding || !slides.length) return;
    const y = window.scrollY;
    const dir: 1 | -1 = y >= settledY ? 1 : -1;
    settledY = y;
    const rests = restRanges();
    if (rests.some(([a, b]) => y >= a - 2 && y <= b + 2)) return;
    const stop = nextStop(y, dir);
    if (stop !== null) glideTo(stop);
  };
  window.addEventListener(
    "scroll",
    () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 140);
    },
    { passive: true },
  );

  prevBtn?.addEventListener("click", () => goTo(indexAt(here()) - 1));
  nextBtn?.addEventListener("click", () => goTo(indexAt(here()) + 1));

  document.addEventListener("keydown", (e) => {
    if (!deckOn || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (isTypingTarget(e.target)) return;
    const down = ["ArrowDown", "ArrowRight", "PageDown"].includes(e.key);
    const up = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key);
    if (!down && !up) return;
    if (step(down ? 1 : -1)) e.preventDefault();
  });

  // In-page links land on the slide that holds their target.
  document.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    const id = decodeURIComponent(link.getAttribute("href")!.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    const track = target.closest<HTMLElement>("[data-work-track]");
    if (!deckOn && track) {
      e.preventDefault();
      const work = document.querySelector<HTMLElement>("[data-work]");
      if (work) window.scrollTo({ top: work.getBoundingClientRect().top + window.scrollY, behavior: reduceMotion() ? "auto" : "smooth" });
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft - 20, behavior: reduceMotion() ? "auto" : "smooth" });
      return;
    }
    if (!deckOn) return;

    const slide = target.closest<HTMLElement>("[data-slide]") ?? target.querySelector<HTMLElement>("[data-slide]");
    const idx = slide ? slides.indexOf(slide) : -1;
    if (idx === -1) return;
    e.preventDefault();
    history.replaceState(null, "", `#${id}`);
    goTo(idx);
    // Move focus with the view, as the browser would for a plain anchor jump
    // (skip link included). A wrapper laid out with display: contents can't
    // take focus, so its slide does.
    const focusEl = getComputedStyle(target).display === "contents" ? slide! : target;
    if (!focusEl.matches("a[href], button, input, select, textarea, summary, [tabindex]")) focusEl.setAttribute("tabindex", "-1");
    focusEl.focus({ preventScroll: true });
  });

  // Keyboard focus: stacked slides cover the ones before them, so the browser
  // may think a focused control is on screen while it sits under another
  // slide. Bring its slide up, scrolled so the control shows.
  document.addEventListener("focusin", (e) => {
    if (!deckOn) return;
    const el = e.target as HTMLElement;
    const slide = el.closest<HTMLElement>("[data-slide]");
    const idx = slide ? slides.indexOf(slide) : -1;
    if (idx === -1) return;
    const vh = window.innerHeight;
    const lo = tops[idx];
    const hi = lo + Math.max(0, heights[idx] - vh);
    const y = here();
    const r = el.getBoundingClientRect();
    const onScreen = indexAt(y) === idx && r.top >= 64 && r.bottom <= vh;
    if (onScreen) return;
    // Within a tall slide, aim for the control; otherwise land on the slide top.
    const within = r.top - slide!.getBoundingClientRect().top - vh * 0.35;
    glideTo(Math.max(lo, Math.min(hi, lo + within)));
  });

  // Phones: pager dots follow the sideways swipe.
  const track = document.querySelector<HTMLElement>("[data-work-track]");
  const pagers = Array.from(document.querySelectorAll<HTMLElement>("[data-pager]"));
  if (track && pagers.length) {
    const syncPager = () => {
      const items = Array.from(track.children) as HTMLElement[];
      const i = items.reduce((best, el, k) => (Math.abs(el.offsetLeft - track.offsetLeft - track.scrollLeft) < Math.abs(items[best].offsetLeft - track.offsetLeft - track.scrollLeft) ? k : best), 0);
      pagers.forEach((p, k) => p.toggleAttribute("data-on", k === i));
    };
    track.addEventListener("scroll", () => requestAnimationFrame(syncPager), { passive: true });
    syncPager();
  }

  scrollJobs.push(frame);
  let resizeTimer = 0;
  const remeasure = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(measure, 120);
  };
  window.addEventListener("resize", remeasure, { passive: true });
  deckQuery.addEventListener("change", measure);
  // Content height changes (fonts, opened case studies) shift every slide after it.
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(remeasure);
    Array.from(document.querySelectorAll<HTMLElement>("[data-slide]")).forEach((el) => ro.observe(el));
  }

  measure();
  if (deckOn && location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const slide = target?.closest<HTMLElement>("[data-slide]") ?? target?.querySelector<HTMLElement>("[data-slide]");
    const idx = slide ? slides.indexOf(slide) : -1;
    if (idx > -1) window.scrollTo({ top: tops[idx], behavior: "auto" });
  }
}

/** Outcome figures count up once when their slide is shown. */
function initCounters(): void {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
  if (!els.length || reduceMotion()) return;
  els.forEach((el) => {
    const to = Number(el.dataset.count ?? 0);
    const pre = el.dataset.countPrefix ?? "";
    const suf = el.dataset.countSuffix ?? "";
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

/** Copy-email buttons: label morphs to a confirmation, then returns. */
function initCopy(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    const value = button.dataset.copy ?? "";
    const live = button.querySelector<HTMLElement>("[data-copy-live]");
    let timer = 0;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        window.location.href = `mailto:${value}`;
        return;
      }
      button.setAttribute("data-copied", "");
      if (live) live.textContent = button.dataset.copiedLabel ?? "Copied";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.removeAttribute("data-copied");
        if (live) live.textContent = "";
      }, 1800);
    });
  });
}

/** Looping status dots run only while on screen. */
function initLiveDots(): void {
  const dots = document.querySelectorAll<HTMLElement>("[data-live-dot]");
  if (!dots.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.toggleAttribute("data-visible", e.isIntersecting));
  });
  dots.forEach((d) => observer.observe(d));
}

/* -------------------------------------------------------------------- init */

export function initSite(): void {
  initHeader();
  initCopy();
  initLiveDots();
  initDeck();
  initCounters();
  initProcessRail();
  initReadAlong();

  if (document.documentElement.classList.contains("motion")) {
    initReveals();
  }

  window.addEventListener("scroll", onScrollFrame, { passive: true });
  window.addEventListener("resize", onScrollFrame, { passive: true });
  onScrollFrame();
}

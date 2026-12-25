import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export { gsap, ScrollSmoother, ScrollTrigger };
export const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
export const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// SCROLL to an element, clear of the fixed header (ScrollSmoother or native)
export const scrollToTarget = (target, smooth = true) => {
  const offset = document.querySelector(".site--header")?.offsetHeight || 0;
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(target, smooth, `top ${offset}px`);
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: smooth && !prefersReducedMotion ? "smooth" : "instant" });
};

export const scrollToY = (y) => {
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTop(y);
  else window.scrollTo({ top: y, behavior: "instant" });
};

export const hashTarget = (hash) => {
  if (!hash || hash === "#") return null;
  try { return document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return null; }
};

// PARALLAX (ScrollTrigger scrub): layers = [{ el, from, to, start, trigger }], yPercent from → to while the section passes.
// Tablet + desktop only: on mobile nothing moves with the scroll. Clean-up: gsap.context in components/Page.jsx
export const initParallax = (layers) => {
  if (prefersReducedMotion || !layers.length) return;
  gsap.matchMedia().add("(min-width: 768px)", () => layers.forEach(({ el, from, to, start = "top bottom", trigger = "section" }) => {
    gsap.utils.toArray(el).forEach((layer) => {
      gsap.fromTo(layer, { yPercent: from }, {
        yPercent: to,
        ease: "none",
        scrollTrigger: { trigger: layer.closest(trigger) || layer, start, end: "bottom top", scrub: true },
      });
    });
  }));
};

// MOUSE PARALLAX (desktop with a fine pointer only) — layers drift with the cursor, each at its own depth.
// x / y = max px offset (rel: true = a fraction of the layer's own size). Returns its clean-up.
export const mouseParallax = (selector, layers) => {
  const area = document.querySelector(selector);
  if (!area || prefersReducedMotion || !finePointer) return () => {};
  const movers = layers.flatMap(({ el, x = 0, y = 0, rel = false }) => gsap.utils.toArray(el, area).map((target) => ({
    x, y, rel, target,
    setX: gsap.quickTo(target, "x", { duration: 1.1, ease: "power3" }),
    setY: gsap.quickTo(target, "y", { duration: 1.1, ease: "power3" }),
  })));
  const move = (nx, ny) => movers.forEach((m) => {
    m.setX(nx * m.x * (m.rel ? m.target.offsetWidth : 1));
    m.setY(ny * m.y * (m.rel ? m.target.offsetHeight : 1));
  });
  const onMove = (e) => {
    const r = area.getBoundingClientRect();
    move(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => move(0, 0);
  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerleave", onLeave);
  return () => {
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("pointerleave", onLeave);
  };
};

// DATA-REVEAL: elements fade in once, when they scroll into view
export const initReveal = () => {
  const items = gsap.utils.toArray("[data-reveal]:not(.is-visible)");
  if (prefersReducedMotion) items.forEach((item) => item.classList.add("is-visible"));
  else if (items.length) {
    ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (batch) => batch.forEach((item, i) => {
        item.style.setProperty("--delay", `${Math.min(i, 4) * 0.12}s`);
        item.classList.add("is-visible");
      }),
    });
  }
};

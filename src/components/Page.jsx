import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import { ScrollSmoother, ScrollTrigger, gsap, hashTarget, initParallax, initReveal, isTouchDevice, prefersReducedMotion, scrollToTarget, scrollToY } from "../lib/motion.js";
import Footer from "./Footer.jsx";
import Newsletter from "./Newsletter.jsx";

// scroll position per history entry, so Back returns to where the visitor was
const positions = JSON.parse(sessionStorage.getItem("scroll-positions") || "{}");
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("pagehide", () => {
  try { sessionStorage.setItem("scroll-positions", JSON.stringify(positions)); } catch { /* storage blocked */ }
});

// newsletter + any other full-width section background
const backgroundParallax = { el: ".section--bg img", from: -5, to: 5 };

// PAGE SHELL — title, smooth scroll, parallax, reveals, scroll position, newsletter and footer.
// smooth = false: native scrolling (cart, checkout, account, order received)
// parallax: layers for initParallax; animate: extra page animations, returns its clean-up. Both must be constants
export default function Page({ title, smooth = true, newsletter = true, bodyClass = "", parallax, animate, children }) {
  const content = useRef(null);
  const { key, hash, state } = useLocation();
  const navigationType = useNavigationType();
  const mounted = useRef(false);

  useLayoutEffect(() => { document.title = title ? `${title} | Unique Candle` : "Unique Candle | More Than A Candle"; }, [title]);

  useLayoutEffect(() => {
    const names = bodyClass.split(" ").filter(Boolean);
    document.body.classList.add(...names);
    return () => document.body.classList.remove(...names);
  }, [bodyClass]);

  // ANIMATIONS (ScrollSmoother first: every ScrollTrigger after it follows its scroll)
  useLayoutEffect(() => {
    let smoother;
    let cleanUp;
    scrollToY(0);
    const context = gsap.context(() => {
      if (smooth && !isTouchDevice && !prefersReducedMotion) {
        smoother = ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.2, effects: true });
      }
      initParallax([...(parallax ?? []), backgroundParallax]);
      initReveal();
      cleanUp = animate?.();
    });

    // page height changed (accordions, filters, images): trigger positions follow. ScrollSmoother does this by itself
    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    if (!smoother) observer.observe(content.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      cleanUp?.();
      context.revert();
      smoother?.kill();
    };
  }, [smooth, parallax, animate]);

  // SCROLL POSITION: #section links, Back / Forward, else the top. state.keepScroll: filters and tabs stay in place
  useLayoutEffect(() => {
    const arriving = !mounted.current;
    mounted.current = true;
    const record = () => { positions[key] = window.scrollY; };
    window.addEventListener("scroll", record, { passive: true });
    const cleanUps = [() => window.removeEventListener("scroll", record)];

    const target = hashTarget(hash);
    const saved = navigationType === "POP" ? positions[key] : undefined;
    if (saved === undefined && target && !arriving) scrollToTarget(target);
    else if (saved !== undefined || target) {
      // land now, and again after images, fonts and sliders have settled — unless the visitor has started scrolling
      let userScrolled = false;
      const stop = () => { userScrolled = true; };
      const land = () => {
        if (userScrolled) return;
        if (saved !== undefined) scrollToY(saved);
        else scrollToTarget(target, false);
      };
      ["wheel", "touchstart", "keydown"].forEach((type) => {
        window.addEventListener(type, stop, { once: true, passive: true });
        cleanUps.push(() => window.removeEventListener(type, stop));
      });
      const frame = requestAnimationFrame(() => { ScrollTrigger.refresh(); land(); });
      const timer = setTimeout(() => { ScrollTrigger.refresh(); land(); }, 600);
      cleanUps.push(() => cancelAnimationFrame(frame), () => clearTimeout(timer));
    } else if (!arriving && !state?.keepScroll) scrollToY(0);

    return () => cleanUps.forEach((run) => run());
  }, [key, hash, state, navigationType]);

  // keyboard and screen reader users start at the new page's content, not at the old link
  const main = useRef(null);
  useEffect(() => {
    if (key !== "default" && !hash) main.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the page opens
  }, []);

  const wrap = (name) => (smooth ? { id: name } : { className: name });
  return (
    <main id="main-content" ref={main} tabIndex={-1} style={{ outline: "none" }}>
      <div {...wrap("smooth-wrapper")}>
        <div {...wrap("smooth-content")} ref={content}>
          {children}
          {newsletter && <Newsletter />}
          <Footer />
        </div>
      </div>
    </main>
  );
}

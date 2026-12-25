import { useEffect, useRef } from "react";
import { Gradient } from "../lib/gradient.js";
import { prefersReducedMotion } from "../lib/motion.js";

// ANIMATED GRADIENT (WebGL) — colours: --gradient-color-1..4 on the canvas in CSS (by id).
// Plays only while visible; reduced motion renders a single still frame
export default function MeshGradient({ id }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gradient = new Gradient();
    gradient.height = canvas.offsetHeight || 600; // draw at the real height (library default is 600px)
    gradient.isStatic = prefersReducedMotion;
    gradient.initGradient(canvas);

    // the library only re-reads the width on resize — keep the height in step with the section
    const fitHeight = () => {
      if (!gradient.mesh || !canvas.offsetHeight || canvas.offsetHeight === gradient.height) return;
      gradient.height = canvas.offsetHeight;
      gradient.resize();
    };
    const sizes = new ResizeObserver(fitHeight);
    sizes.observe(canvas);

    let frame = 0;
    let waited = 0;
    const sync = () => {
      if (!gradient.mesh) { // wait until WebGL is set up (gives up after ~5s, e.g. no WebGL)
        if (waited++ < 300) frame = requestAnimationFrame(sync);
        return;
      }
      fitHeight();
      if (gradient.isIntersecting && !gradient.conf.playing) gradient.play();
      if (!gradient.isIntersecting && gradient.conf.playing) gradient.pause();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      gradient.isIntersecting = entry.isIntersecting;
      cancelAnimationFrame(frame);
      sync();
    });
    if (!prefersReducedMotion) visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      gradient.destroy();
    };
  }, []);

  return <canvas id={id} ref={ref} />;
}

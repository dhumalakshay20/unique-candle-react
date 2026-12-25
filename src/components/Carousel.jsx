import { useEffect, useRef, useState } from "react";
import { Autoplay, EffectCoverflow, Keyboard } from "swiper/modules";
import { Swiper } from "swiper/react";
import { img } from "../lib/images.js";
import { prefersReducedMotion } from "../lib/motion.js";

const modules = [Autoplay, EffectCoverflow, Keyboard];
const keyboard = { enabled: true, onlyInViewport: true };

// reads the fluid clamp() gap from the CSS as px, so Swiper's spacing follows the design tokens
const syncGap = (swiper) => {
  const gap = parseFloat(getComputedStyle(swiper.el).columnGap) || 0;
  if (swiper.params.spaceBetween === gap) return;
  swiper.params.spaceBetween = gap;
  swiper.update();
};

// CAROUSEL — loop, arrows, autoplay only while on screen; when every slide already fits: no arrows, dragging or autoplay.
// children: <SwiperSlide>s; before: decor behind the slider; other props go to Swiper
export default function Carousel({ className, label, reveal = "up", itemName, delay, gap = false, before, onSlideClick, children, ...options }) {
  const box = useRef(null);
  const [swiper, setSwiper] = useState(null);

  useEffect(() => {
    if (!swiper) return;
    const element = box.current;
    let visible = false;
    let fits = false;
    const sync = () => {
      fits = swiper.slides.length <= swiper.params.slidesPerView;
      element.classList.toggle("no--nav", fits);
      swiper.allowTouchMove = !fits;
      if (prefersReducedMotion) return;
      const play = visible && !fits;
      if (play && !swiper.autoplay.running) swiper.autoplay.start();
      if (!play && swiper.autoplay.running) swiper.autoplay.stop();
    };
    const onResize = () => {
      if (gap) syncGap(swiper);
      sync();
    };
    onResize();
    swiper.on("breakpoint resize", onResize);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.2 });
    observer.observe(element);

    // --arrow-top = vertical centre of the cards, re-measured whenever they change height
    const slide = element.querySelector(".swiper-slide");
    const placeArrows = () => {
      const rect = slide.getBoundingClientRect();
      if (rect.height) element.style.setProperty("--arrow-top", `${rect.top - element.getBoundingClientRect().top + rect.height / 2}px`);
    };
    const sizes = new ResizeObserver(placeArrows);
    sizes.observe(slide);

    return () => {
      observer.disconnect();
      sizes.disconnect();
      if (!swiper.destroyed) swiper.off("breakpoint resize", onResize);
    };
  }, [swiper, gap]);

  // a drag also ends in a click: Swiper sets allowClick to false for that one
  const onClickCapture = (e) => { if (swiper?.allowClick) onSlideClick?.(e, swiper); };

  return (
    <div className={className} role="group" aria-label={label} data-reveal={reveal} ref={box} onClickCapture={onSlideClick && onClickCapture}>
      {before}
      <Swiper
        modules={modules}
        loop
        grabCursor
        keyboard={keyboard}
        autoplay={prefersReducedMotion ? false : { delay, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSwiper={setSwiper}
        {...options}
      >
        {children}
      </Swiper>
      <button type="button" className="slider--arrow prev" aria-label={`Previous ${itemName}`} onClick={() => swiper?.slidePrev()}><img src={img("common/chevron-left.svg")} width="24" height="24" alt="" /></button>
      <button type="button" className="slider--arrow next" aria-label={`Next ${itemName}`} onClick={() => swiper?.slideNext()}><img src={img("common/chevron-right.svg")} width="24" height="24" alt="" /></button>
    </div>
  );
}

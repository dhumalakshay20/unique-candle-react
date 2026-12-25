import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { SwiperSlide } from "swiper/react";
import Carousel from "../components/Carousel.jsx";
import MeshGradient from "../components/MeshGradient.jsx";
import Page from "../components/Page.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { bestSellers, categories, newArrivals } from "../data/catalog.js";
import { faqs } from "../data/content.js";
import { socials } from "../data/menus.js";
import { paths } from "../data/paths.js";
import { img, srcSet } from "../lib/images.js";
import { finePointer, gsap, mouseParallax, prefersReducedMotion } from "../lib/motion.js";
import { useMediaQuery } from "../lib/useMediaQuery.js";

const occasions = [
  { title: "Wedding", slug: "wedding", w: 1000, h: 1500 },
  { title: "Birthday", slug: "birthday", w: 683, h: 1024 },
  { title: "Baby Shower", slug: "baby-shower", w: 1000, h: 1000 },
  { title: "Ramadan", slug: "ramadan", w: 736, h: 981 },
];
const lorem = "Excepteur sint occaecat cupid atat non proident, sunt in culpa qui officiae";
const instagram = { href: socials[0].url, target: "_blank", rel: "noopener noreferrer" };

// PARALLAX LAYERS — yPercent from → to, start (hero layers start at the page top), trigger = closest ancestor (default: its section)
const parallax = [
  { el: ".hero--splash", from: 0, to: -10, start: "top top" },
  // hero text rises faster than the scroll (the content only — .hero--top keeps its dark bg in place)
  { el: ".hero--top .hero--content", from: 0, to: -200, start: "top top" },
  { el: ".about--backdrop", from: 4, to: -4 },
  // "Signature of Taste" glass boxes: each at its own speed
  { el: ".feature--card.craftsmanship", from: 18, to: -18 },
  { el: ".feature--card.handmade", from: 34, to: -34 },
  { el: ".feature--card.warranty", from: 10, to: -10 },
  { el: ".feature--card.eco", from: 42, to: -42 },
  { el: ".decor--splash img", from: 8, to: -8 },
  { el: ".panel--card .img--box", from: -5, to: 5, trigger: ".panel--card" },
  { el: ".corporate--gifting .img--box img", from: 6, to: -6 },
];

const animate = () => {
  // FIND YOUR CANDLE panels (two columns only): the left one rises and the right one sinks while the section scrolls past.
  // Tweens --panel-y (CSS: translate), so the reveal slide-in on transform still plays
  if (!prefersReducedMotion) {
    gsap.matchMedia().add("(min-width: 992px)", () => {
      [[".panel--card.personalize", -24], [".panel--card.scent", 24]].forEach(([selector, to]) => {
        gsap.fromTo(selector, { "--panel-y": "0%" }, {
          "--panel-y": `${to}%`,
          ease: "none",
          scrollTrigger: { trigger: ".split--panels", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
  }

  // hero: the splash floats against the cursor; scale 1.07 = 3.5% spare per side vs 2.6% max drift, so its edges never show
  if (finePointer && !prefersReducedMotion) gsap.set(".splash--inner", { scale: 1.07 });
  const cleanUps = [
    mouseParallax(".hero--banner", [{ el: ".splash--inner", x: -0.026, y: -0.032, rel: true }]),
    mouseParallax(".about--brand", [
      { el: ".feature--card.craftsmanship", x: 22, y: 16 },
      { el: ".feature--card.handmade", x: 38, y: 26 },
      { el: ".feature--card.warranty", x: 16, y: 12 },
      { el: ".feature--card.eco", x: 48, y: 32 },
      { el: ".about--backdrop", x: -20, y: -14 },
    ]),
  ];
  return () => cleanUps.forEach((run) => run());
};

function Hero() {
  const banner = useRef(null);
  const top = useRef(null);
  const background = useRef(null);

  // when the text is taller than the curtain's pull-up (tablet / mobile), stretch the curtain up to the section top
  useEffect(() => {
    const extend = () => {
      const gap = Math.max(0, Math.round(background.current.getBoundingClientRect().top - banner.current.getBoundingClientRect().top));
      banner.current.style.setProperty("--hero-extend", `${gap}px`);
    };
    const observer = new ResizeObserver(extend);
    observer.observe(top.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero--banner" id="hero" ref={banner}>
      <div className="hero--top" ref={top}>
        <div className="container">
          <div className="hero--content">
            <h1 className="hero--title">Crafted To Be Unique</h1>
            <p className="hero--text">{lorem}</p>
            <Link to="/#best-sellers" className="btn btn--primary"><span>Shop Now</span></Link>
          </div>
        </div>
      </div>
      {/* two layers: animated gradient background and the splash graphics (parallax) */}
      <div className="hero--bg" aria-hidden="true" ref={background}>
        <div className="hero--curtain"><MeshGradient id="gradient-canvas" /></div>
        <div className="hero--splash">
          <div className="splash--inner">
            <img srcSet={srcSet("hero/hero-splash-768.webp 768w", "hero/hero-splash-1280.webp 1280w", "hero/hero-splash-1920.webp 1920w", "hero/hero-splash.webp 2560w")} sizes="(max-width: 767.98px) 150vw, 100vw" src={img("hero/hero-splash-1920.webp")} width="2560" height="1085" alt="" fetchPriority="high" />
            <span className="hero--flame">
              <svg viewBox="0 0 62 195" preserveAspectRatio="none" focusable="false">
                <defs>
                  <radialGradient id="flame-fill" cx="30" cy="135" r="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#fffdf2" stopOpacity="0.85" />
                    <stop offset="0.35" stopColor="#ffe7ad" stopOpacity="0.7" />
                    <stop offset="0.7" stopColor="#ffb24d" stopOpacity="0.3" />
                    <stop offset="1" stopColor="#e8742a" stopOpacity="0" />
                  </radialGradient>
                  <filter id="flame-soft" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="2.5" /></filter>
                </defs>
                <path d="M14 0C18 40 56 95 56 145C56 175 44 193 30 193C15 193 5 176 5 148C5 100 10 45 14 0Z" fill="url(#flame-fill)" filter="url(#flame-soft)" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about--brand" id="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="content--box" data-reveal="up">
              <span className="section--title">About the brand</span>
              <h2 className="section--subtitle">A Signature Of Taste</h2>
              <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
              <Link to={paths.about} className="btn btn--primary"><span>Read Our Story</span></Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about--collage">
              <div className="about--backdrop" aria-hidden="true">
                <img className="about--shade" src={img("about/about-shade.webp")} width="512" height="472" alt="" loading="lazy" />
                <img className="about--image" loading="lazy" srcSet={srcSet("about/about-backdrop-504.webp 504w", "about/about-backdrop.webp 1007w")} sizes="(min-width: 992px) 54vw, min(121vw, 772px)" src={img("about/about-backdrop.webp")} width="1007" height="930" alt="" />
              </div>
              <ul className="feature--list">
                <li className="feature--card craftsmanship" data-reveal="fade">
                  <img loading="lazy" srcSet={srcSet("about/about-craftsmanship-224.webp 224w", "about/about-craftsmanship.webp 448w")} sizes="(min-width: 992px) 12vw, min(28vw, 180px)" src={img("about/about-craftsmanship.webp")} width="448" height="449" alt="" />
                  <h3 className="feature--title">11 Years of Craftsmanship</h3>
                </li>
                <li className="feature--card handmade" data-reveal="fade">
                  <img loading="lazy" srcSet={srcSet("about/about-handmade-206.webp 206w", "about/about-handmade.webp 411w")} sizes="(min-width: 992px) 12vw, min(28vw, 180px)" src={img("about/about-handmade.webp")} width="411" height="424" alt="" />
                  <h3 className="feature--title">Handmade, In-House</h3>
                </li>
                <li className="feature--card warranty" data-reveal="fade">
                  <img src={img("about/about-warranty.webp")} width="208" height="233" alt="" loading="lazy" />
                  <h3 className="feature--title">Lifetime Warranty</h3>
                </li>
                <li className="feature--card eco" data-reveal="fade">
                  <img loading="lazy" srcSet={srcSet("about/about-eco-182.webp 182w", "about/about-eco.webp 363w")} sizes="(min-width: 992px) 11vw, min(25vw, 160px)" src={img("about/about-eco.webp")} width="363" height="427" alt="" />
                  <h3 className="feature--title">Environment<br />Friendly</h3>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="shop--category" id="categories">
      <div className="section--bg" aria-hidden="true">
        <img src={img("categories/categories-bg.webp")} width="1920" height="1425" alt="" loading="lazy" />
      </div>
      <div className="container">
        <div className="title--wrapper white" data-reveal="up">
          <span className="section--title">Shop by category</span>
          <h2 className="section--subtitle">Made To Be Remembered</h2>
          <p className="section--text">{lorem}</p>
        </div>
        <div className="row justify-content-center category--grid">
          {categories.map((category) => (
            <div className="col-6 col-lg-3" key={category.slug}>
              <Link to={paths.category(category.slug)} className="category--card" data-reveal="up">
                <div className="img--box">
                  <img src={img(`categories/${category.img}.webp`)} width="315" height="428" alt={category.alt} loading="lazy" />
                </div>
                <div className="card--body">
                  <span className="card--bg" aria-hidden="true"></span>
                  <h3 className="card--title">{category.title}</h3>
                  <p>Consectetur adipiscing elit, sed do eiusmod</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <div className="section--action" data-reveal="up">
          <Link to={paths.shop} className="btn btn--primary"><span>View All Categories</span></Link>
        </div>
      </div>
    </section>
  );
}

const productBreakpoints = { 576: { slidesPerView: 1.6 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } };

function ProductSlider({ id, className, label, title, text, products, viewAll, splash }) {
  return (
    <section className={`product--section ${className}`} id={id}>
      <div className="container">
        <div className="title--wrapper" data-reveal="up">
          <span className="section--title">{label}</span>
          <h2 className="section--subtitle">{title}</h2>
          {text && <p className="section--text">{text}</p>}
        </div>
        <Carousel className="product--carousel" label={label} itemName="products" speed={1400} slidesPerView={1.15} breakpoints={productBreakpoints} delay={3200} gap before={<div className="decor--splash" aria-hidden="true">{splash}</div>}>
          {products.map((slug) => <SwiperSlide key={slug}><ProductCard slug={slug} /></SwiperSlide>)}
        </Carousel>
        <div className="section--action" data-reveal="up">
          <Link to={viewAll} className="btn btn--primary"><span>View All</span></Link>
        </div>
      </div>
    </section>
  );
}

function FindYourCandle() {
  return (
    <section className="find--candle" id="find-your-candle">
      <div className="container">
        <div className="title--wrapper" data-reveal="up">
          <span className="section--title">Find Your Candle</span>
          <h2 className="section--subtitle">If You Can Imagine It,<br />We Can Create It</h2>
          <p className="section--text">{lorem}</p>
        </div>
      </div>
      <div className="split--panels">
        <Link to={paths.personalize} className="panel--card personalize" data-reveal="left">
          <div className="img--box" aria-hidden="true">
            <div className="img--inner">
              <img src={img("find-your-candle/personalize.webp")} width="960" height="730" alt="" loading="lazy" />
              <img className="panel--patch" src={img("find-your-candle/personalize-patch.svg")} width="145" height="94" alt="" />
            </div>
          </div>
          <div className="panel--content">
            <h3 className="panel--title">Personalize Your Candle</h3>
            <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
        </Link>
        <Link to={paths.findYourScent} className="panel--card scent" data-reveal="right">
          <div className="img--box" aria-hidden="true">
            <div className="img--inner">
              <img src={img("find-your-candle/find-your-scent.webp")} width="960" height="730" alt="" loading="lazy" />
            </div>
          </div>
          <div className="panel--content">
            <h3 className="panel--title">Find Your Scent</h3>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.</p>
          </div>
        </Link>
      </div>
    </section>
  );
}

// --focus drives the side-slide blur + title size in CSS (0 = active, 1 = side slide)
const focusOccasions = (swiper) => swiper.slides.forEach((slide) => {
  slide.style.setProperty("--focus", Math.min(Math.abs(slide.progress), 1).toFixed(3));
});
const occasionBreakpoints = { 768: { slidesPerView: 1.5 }, 1200: { slidesPerView: 1.7 } };

// a click on a side slide brings it to the centre instead of following its link
const centreSlide = (e, swiper) => {
  const slide = e.target.closest(".swiper-slide");
  if (!slide || slide.classList.contains("swiper-slide-active")) return;
  e.preventDefault();
  swiper.slideToLoop(Number(slide.dataset.swiperSlideIndex));
};

function Occasions() {
  // coverflow pull toward the centre: on phones the slide is ~300px, 100px would hide the side slides behind the active one
  const phone = useMediaQuery("(max-width: 767.98px)");

  return (
    <section className="shop--occasion" id="occasions">
      <div className="section--bg occasion--bg" aria-hidden="true"><MeshGradient id="occasion-gradient" /></div>
      <div className="container">
        <div className="title--wrapper" data-reveal="up">
          <span className="section--title">Shop by occasion</span>
          <h2 className="section--subtitle">More Than A Candle.</h2>
          <p className="section--text">{lorem}</p>
        </div>
      </div>
      <Carousel
        className="occasion--carousel"
        label="Shop by occasion"
        itemName="occasion"
        effect="coverflow"
        coverflowEffect={{ rotate: 0, stretch: phone ? "10%" : 100, depth: 150, modifier: 3, slideShadows: true }}
        centeredSlides
        slidesPerView={1.15}
        breakpoints={occasionBreakpoints}
        initialSlide={1}
        speed={1000}
        delay={4000}
        onSetTranslate={focusOccasions}
        onSlideClick={centreSlide}
      >
        {/* set 2 only fills the loop — hidden from screen readers and the tab order */}
        {[false, true].flatMap((copy) => occasions.map(({ title, slug, w, h }) => (
          <SwiperSlide key={slug + copy} aria-hidden={copy || undefined}>
            <Link to={paths.occasion(slug)} className="occasion--card" tabIndex={copy ? -1 : undefined}>
              <img src={img(`occasions/occasion-${slug}.webp`)} width={w} height={h} alt="" loading="lazy" />
              <h3 className="card--title">{title}</h3>
            </Link>
          </SwiperSlide>
        )))}
      </Carousel>
      <div className="container">
        <div className="section--action" data-reveal="up">
          <Link to={paths.occasions} className="btn btn--primary"><span>Shop All</span></Link>
        </div>
      </div>
    </section>
  );
}

function CorporateGifting() {
  const video = useRef(null);

  // the video loads and plays only while on screen; reduced motion keeps the poster frame
  useEffect(() => {
    if (prefersReducedMotion) return;
    const element = video.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    }, { rootMargin: "200px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="corporate--gifting" id="corporate-gifting">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="content--box" data-reveal="up">
              <span className="section--title">Corporate Gifting</span>
              <h2 className="section--subtitle">A Gift Like No Other.</h2>
              <Link to={paths.corporate} className="btn btn--primary"><span>Customize</span></Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="img--box" data-reveal="right">
              <video className="gift--video" width="1280" height="720" poster={img("corporate-gifting/corporate-gift-poster.webp")} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} ref={video}>
                <source src={img("corporate-gifting/corporate-gift.webm")} type="video/webm" />
                <source src={img("corporate-gifting/corporate-gift-web.mp4")} type="video/mp4" />
              </video>
              <img src={img("corporate-gifting/corporate-gifting.webp")} width="964" height="915" alt="Unique Candle corporate gift boxes in burgundy, green and gold with copper drinkware" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0); // index of the open question, null = all closed
  const items = faqs.map((faq, i) => ({ ...faq, i }));
  return (
    <section className="faq--section" id="faqs">
      <div className="container">
        <div className="title--wrapper" data-reveal="up">
          <span className="section--title">FAQs</span>
          <h2 className="section--subtitle">A Little More About Us</h2>
        </div>
        <div className="faq--grid">
          {[items.slice(0, 4), items.slice(4)].map((column) => (
            <div className="faq--column" key={column[0].i}>
              {column.map(({ q, a, i }) => (
                <div className={`faq--item${i === open ? " active" : ""}`} key={i}>
                  <h3 className="faq--question">
                    <button type="button" id={`faq-btn-${i}`} aria-expanded={i === open} aria-controls={`faq-${i}`} onClick={() => setOpen(i === open ? null : i)}>
                      <span>{q}</span>
                      <span className="faq--icon" aria-hidden="true">
                        <img className="plus" src={img("faq/plus.svg")} width="18" height="18" alt="" />
                        <img className="minus" src={img("faq/minus.svg")} width="18" height="18" alt="" />
                      </span>
                    </button>
                  </h3>
                  <div className="faq--answer" id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`}>
                    <div><p>{a}</p></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  return (
    <section className="instagram--feed" id="instagram">
      <div className="container">
        <div className="title--wrapper" data-reveal="up">
          <a className="section--title" {...instagram}><img src={img("instagram/instagram.webp")} width="48" height="48" alt="" loading="lazy" /> @unique_candle_official</a>
          <h2 className="section--subtitle"><a {...instagram}>Follow Us</a></h2>
          <p className="section--text">{lorem}</p>
        </div>
      </div>
      <div className="insta--marquee">
        <ul className="marquee--track">
          {/* set 2 only fills the endless marquee */}
          {[false, true].flatMap((copy) => [1, 2, 3, 4, 5].map((n) => (
            <li key={n + String(copy)} aria-hidden={copy || undefined}>
              <a {...instagram} className="insta--post" tabIndex={copy ? -1 : undefined} aria-label={`View Instagram post ${n}`}>
                <img src={img(`instagram/instagram-${n}.webp`)} width="560" height="560" alt="" loading="lazy" />
              </a>
            </li>
          )))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page parallax={parallax} animate={animate}>
      <Hero />
      <About />
      <Categories />
      <ProductSlider
        id="best-sellers" className="best--sellers" label="Best Sellers" title="Distinctive By Design" products={bestSellers} viewAll={paths.bestSellers}
        splash={<img loading="lazy" srcSet={srcSet("best-sellers/bestsellers-splash-800.webp 800w", "best-sellers/bestsellers-splash-1280.webp 1280w", "best-sellers/bestsellers-splash-1920.webp 1920w", "best-sellers/bestsellers-splash.webp 2560w")} sizes="(min-width: 1600px) 123vw, (min-width: 1400px) 1940px, (min-width: 1200px) 1675px, (min-width: 992px) 1410px, 147vw" src={img("best-sellers/bestsellers-splash.webp")} width="2560" height="838" alt="" />}
      />
      <FindYourCandle />
      <ProductSlider
        id="new-arrivals" className="new--arrivals" label="New Arrivals" title="Scents You Can Feel Good About" text={lorem} products={newArrivals} viewAll={paths.newArrivals}
        splash={<img loading="lazy" srcSet={srcSet("new-arrivals/new-arrivals-splash-768.webp 768w", "new-arrivals/new-arrivals-splash-1280.webp 1280w", "new-arrivals/new-arrivals-splash.webp 1920w")} sizes="100vw" src={img("new-arrivals/new-arrivals-splash.webp")} width="1920" height="910" alt="" />}
      />
      <Occasions />
      <CorporateGifting />
      <Faq />
      <Instagram />
    </Page>
  );
}

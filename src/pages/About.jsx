import { Link } from "react-router";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Lines from "../components/Lines.jsx";
import Page from "../components/Page.jsx";
import { loremShort } from "../data/content.js";
import { paths } from "../data/paths.js";
import { img, srcSet } from "../lib/images.js";
import { mouseParallax } from "../lib/motion.js";

const steps = ["Thoughtful Materials", "Handcrafted With Care", "Designed For Every Occasion"];
const values = [["Quality", "value-quality"], ["Sustainability", "value-sustainability"], ["Authenticity", "value-authenticity"], ["Community", "value-community"]];
const reasons = ["Premium,\nlong-lasting\ncandles", "Options for\npersonal and\ncorporate gifting", "Thoughtful\nand elegant\ndesigns", "Created for\nlife's special\noccasions"];
const collections = [
  { img: "collection-1", w: 417, alt: "Ivory candle sculpted as a ball of tulips" },
  { img: "collection-2", w: 305, alt: "Marbled amber pillar candle" },
  { img: "collection-3", w: 229, alt: "Ivory ribbed pillar candle" },
  { img: "collection-4", w: 397, alt: "Ivory lotus candle with gold edges" },
  { img: "collection-5", w: 292, alt: "Candle in an embossed gold container topped with a coral flower" },
];

const drift = (el, amount) => ({ el, from: amount, to: -amount });
const parallax = [
  { el: ".inner--bg img", from: 0, to: 8, start: "top top" },
  { el: ".craft--bg img", from: -3, to: 3 },
  { el: ".why--bg img", from: -3, to: 3 },
  // side decor: fastest layer (nearest to the eye)
  drift(".story--candles", 12),
  drift(".values--flower.left", 14),
  drift(".values--flower.right", 18),
  drift(".collections--decor.left", 14),
  drift(".collections--decor.right", 18),
  // CONTENT LAYERS — never on a [data-reveal] element with a transform reveal (its CSS transition would fight the scrub)
  drift(".our--story .container", -15),
  drift(".value--card:nth-child(odd)", 8),
  drift(".value--card:nth-child(even)", 24),
  drift(".feature--tile:nth-child(odd)", 16),
  drift(".feature--tile:nth-child(even)", 45),
  // collections: each candle at its own speed → a wave
  ...[10, 24, 5, 28, 16].map((amount, i) => drift(`.collection--list li:nth-child(5n+${i + 1})`, amount)),
];

// vertical only: these images are cut at the screen edge, a sideways drift would show the cut
const animate = () => {
  const cleanUps = [
    mouseParallax(".our--story", [{ el: ".story--candles.left img", y: -14 }, { el: ".story--candles.right img", y: 14 }]),
    mouseParallax(".our--values", [{ el: ".values--flower.left img", y: -12 }, { el: ".values--flower.right img", y: 16 }]),
    mouseParallax(".our--collections", [{ el: ".collections--decor.left img", y: -12 }, { el: ".collections--decor.right img", y: 16 }]),
  ];
  return () => cleanUps.forEach((run) => run());
};

// decorative side image pair: [class, file, width, height]
const Decor = ({ className, file, w, h }) => (
  <div className={className} aria-hidden="true"><img src={img(`about-page/${file}.webp`)} width={w} height={h} alt="" loading="lazy" /></div>
);

export default function About() {
  return (
    <Page title="About Us" parallax={parallax} animate={animate}>
      {/* HERO */}
      <section className="inner--hero about--hero" id="hero">
        <div className="inner--bg" aria-hidden="true">
          <img srcSet={srcSet("about-page/about-hero-1280.webp 1280w", "about-page/about-hero-1920.webp 1920w", "about-page/about-hero.webp 2560w")} sizes="(max-width: 767.98px) 190vw, 112vw" src={img("about-page/about-hero-1920.webp")} width="2560" height="871" alt="" fetchPriority="high" />
        </div>
        <div className="hero--wave" aria-hidden="true">
          <img srcSet={srcSet("about-page/about-wave-1280.webp 1280w", "about-page/about-wave-2000.webp 2000w", "about-page/about-wave.webp 2635w")} sizes="(max-width: 767.98px) 180vw, 103vw" src={img("about-page/about-wave-2000.webp")} width="2635" height="641" alt="" />
        </div>
        <div className="container">
          <Breadcrumb items={[["Home", "/"], ["About us"]]} className="white" />
          <div className="inner--content">
            <h1 className="inner--title">About Unique Candle</h1>
            <p className="inner--text">Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <Link to={paths.shop} className="btn btn--primary"><span>Shop Our Collection</span></Link>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="our--story" id="our-story">
        <Decor className="story--candles left" file="story-candles-left" w={600} h={1048} />
        <Decor className="story--candles right" file="story-candles-right" w={640} h={1190} />
        <div className="container">
          <div className="content--box" data-reveal="up">
            <span className="section--title">Our Story</span>
            <h2 className="section--subtitle">A Signature<br />Of Taste</h2>
            <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
            <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
          </div>
        </div>
      </section>

      {/* OUR CRAFTSMANSHIP */}
      <section className="our--craft" id="craftsmanship">
        <Decor className="craft--bg" file="craft-bg" w={1594} h={883} />
        <div className="container">
          <div className="title--wrapper white" data-reveal="up">
            <span className="section--title">Our Craftsmanship</span>
            <h2 className="section--subtitle">The Art Behind<br />Every Candle</h2>
          </div>
          <ul className="steps--list">
            {steps.map((title) => (
              <li className="step--card" data-reveal="up" key={title}>
                <h3 className="card--title">{title}</h3>
                <p>{loremShort}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="our--values" id="values">
        <div className="container">
          <div className="title--wrapper" data-reveal="up">
            <span className="section--title">Our Values</span>
            <h2 className="section--subtitle">What We Stand For</h2>
          </div>
          <div className="values--wrapper">
            <Decor className="values--flower left" file="values-flower-left" w={728} h={958} />
            <Decor className="values--flower right" file="values-flower-right" w={506} h={984} />
            <ul className="values--list">
              {values.map(([title, file]) => (
                <li className="value--card" key={title}>
                  <div className="value--media" data-reveal="up">
                    <img src={img(`about-page/${file}.webp`)} width="600" height="502" alt="" loading="lazy" />
                    <h3 className="card--title">{title}</h3>
                  </div>
                  <p data-reveal="up">Every Unique Candle begins with an idea and comes to life through thoughtful design.</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why--us" id="why-us">
        <Decor className="why--bg" file="why-bg" w={1766} h={776} />
        <div className="container">
          <div className="why--content">
            <div className="title--wrapper white" data-reveal="up">
              <span className="section--title">Why Us</span>
              <h2 className="section--subtitle">Why Choose<br />Unique Candle</h2>
            </div>
            <ul className="tile--grid">
              {reasons.map((reason) => <li className="feature--tile" data-reveal="fade" key={reason}><Lines text={reason} /></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="our--collections" id="collections">
        <Decor className="collections--decor left" file="collections-decor-left" w={996} h={820} />
        <Decor className="collections--decor right" file="collections-decor-right" w={1032} h={934} />
        <div className="container">
          <div className="title--wrapper" data-reveal="up">
            <span className="section--title">Collections</span>
            <h2 className="section--subtitle">Explore Our<br />Collections</h2>
          </div>
          <ul className="collection--list" data-reveal="up">
            {collections.map((item) => <li key={item.img}><img src={img(`about-page/${item.img}.webp`)} width={item.w} height="608" alt={item.alt} loading="lazy" /></li>)}
          </ul>
          <div className="btn--group" data-reveal="up">
            <Link to={paths.shop} className="btn btn--primary"><span>Shop Now</span></Link>
            <Link to={paths.corporate} className="btn btn--primary light"><span>Corporate Gifting</span></Link>
          </div>
        </div>
      </section>
    </Page>
  );
}

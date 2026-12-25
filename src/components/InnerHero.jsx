import { Link } from "react-router";
import { img, srcSet } from "../lib/images.js";
import Breadcrumb from "./Breadcrumb.jsx";

// parallax layer for pages with this hero: <Page parallax={heroParallax}>
export const heroParallax = [{ el: ".inner--bg img", from: 0, to: 8, start: "top top" }];

// INNER PAGE HERO: background image, wave, breadcrumb, title, text, optional button { label, to }
export default function InnerHero({ title, text, button, crumbs = [["Home", "/"], [title]] }) {
  return (
    <section className="inner--hero shop--hero" id="hero">
      <div className="inner--bg" aria-hidden="true">
        <img srcSet={srcSet("shop/shop-hero-1280.webp 1280w", "shop/shop-hero-1920.webp 1920w", "shop/shop-hero.webp 2560w")} sizes="(max-width: 767.98px) 190vw, 112vw" src={img("shop/shop-hero-1920.webp")} width="2560" height="789" alt="" fetchPriority="high" />
      </div>
      <div className="hero--wave" aria-hidden="true">
        <img srcSet={srcSet("shop/shop-wave-1280.webp 1280w", "shop/shop-wave-2000.webp 2000w", "shop/shop-wave.webp 2722w")} sizes="(max-width: 767.98px) 200vw, 119vw" src={img("shop/shop-wave-2000.webp")} width="2722" height="671" alt="" />
      </div>
      <div className="container">
        <Breadcrumb items={crumbs} className="white" />
        <div className="inner--content">
          <h1 className="inner--title">{title}</h1>
          {text && <p className="inner--text">{text}</p>}
          {button && <Link to={button.to} className="btn btn--primary"><span>{button.label}</span></Link>}
        </div>
      </div>
    </section>
  );
}

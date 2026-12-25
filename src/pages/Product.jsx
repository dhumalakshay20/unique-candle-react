import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Carousel from "../components/Carousel.jsx";
import Page from "../components/Page.jsx";
import ProductCard from "../components/ProductCard.jsx";
import WishButton from "../components/WishButton.jsx";
import { useStore } from "../context/store.js";
import { catalog, categoryTitle, relatedProducts, swatchNames } from "../data/catalog.js";
import { formatDate } from "../data/content.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";
import NotFound from "./NotFound.jsx";

// lifestyle shots shown after the product's own photo
const photos = [
  { img: "product/product-gallery-1.webp", w: 715, h: 981, alt: "Rows of freshly poured container candles" },
  { img: "product/product-gallery-2.webp", w: 714, h: 980, alt: "Lit amber jar candle with a dark rose" },
  { img: "product/product-gallery-3.webp", w: 979, h: 1344, alt: "Hands holding a lit container candle" },
  { img: "product/product-gallery-4.webp", w: 720, h: 988, alt: "Lighting a candle with a match" },
];
// TODO: placeholder copy
const tabs = [
  { key: "details", label: "Product Details", points: ["Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."] },
  { key: "ingredients", label: "Ingredients", points: ["Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."] },
  { key: "care", label: "Care & Safety", points: ["Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."] },
];
const demoReviews = [
  { id: 1, name: "Roy Oberoy", date: "2026-11-18", verified: true, stars: 5, text: "“Exquisite craftsmanship and beautiful, long-lasting scents. A true luxury for our home. The custom candle we ordered for our event was beyond stunning.”" },
  { id: 2, name: "Roy Oberoy", date: "2026-11-09", verified: true, stars: 4, text: "“Exquisite craftsmanship and beautiful, long-lasting scents. A true luxury for our home. Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.”" },
  { id: 3, name: "Roy Oberoy", date: "2026-10-27", verified: false, stars: 4, text: "“The custom candle we ordered for our event was beyond stunning. Every detail was perfect.”" },
];
const usps = [["usp-delivery", 72, 60, "UAE-Wide Delivery"], ["usp-gift", 72, 60, "Gift-Ready Packaging"], ["usp-secure", 54, 59, "Secure Payment"], ["usp-returns", 72, 60, "Easy Returns"]];
const relatedBreakpoints = { 576: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1400: { slidesPerView: 4 } };
const galleryModules = [Keyboard];
const keyboard = { enabled: true, onlyInViewport: true };

// className: gold | small
function Rating({ stars, className = "" }) {
  return <span className={`rating ${className}`.trim()} role="img" aria-label={`Rated ${stars} out of 5`}>{Array.from({ length: stars }, (_, i) => <i key={i}></i>)}</span>;
}

function Gallery({ product }) {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);
  const images = [{ ...product, cutout: !product.photo }, ...photos];
  return (
    <div className="product--gallery">
      <Swiper className="gallery--main" modules={galleryModules} speed={800} spaceBetween={12} grabCursor keyboard={keyboard} onSwiper={setSwiper} onSlideChange={(slider) => setActive(slider.activeIndex)}>
        {images.map((photo, i) => (
          <SwiperSlide key={photo.img}><img className={photo.cutout && "is-cutout"} loading={i ? "lazy" : undefined} src={img(photo.img)} width={photo.w} height={photo.h} alt={photo.alt} fetchPriority={i ? undefined : "high"} /></SwiperSlide>
        ))}
      </Swiper>
      <ul className="gallery--thumbs">
        {images.map((photo, i) => (
          <li key={photo.img}><button type="button" className={`gallery--thumb${i === active ? " active" : ""}`} aria-label={`Show image ${i + 1} of ${images.length}`} aria-current={i === active || undefined} onClick={() => swiper.slideTo(i)}><img src={img(photo.img)} width="95" height="95" alt="" loading="lazy" /></button></li>
        ))}
      </ul>
    </div>
  );
}

function QuantityStepper({ value, onChange }) {
  const [draft, setDraft] = useState(null); // text while typing, checked on blur
  const set = (next) => onChange(Math.min(Math.max(next || 1, 1), 99));
  const commit = () => {
    if (draft !== null) set(Number.parseInt(draft, 10));
    setDraft(null);
  };
  return (
    <div className="quantity--stepper">
      <button type="button" className="step--btn" aria-label="Decrease quantity" onClick={() => set(value - 1)}>-</button>
      <input type="number" id="quantity" className="qty" value={draft ?? value} min="1" max="99" inputMode="numeric" onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === "Enter" && commit()} />
      <button type="button" className="step--btn" aria-label="Increase quantity" onClick={() => set(value + 1)}>+</button>
    </div>
  );
}

function ProductForm({ product }) {
  const { colours, scents, sizes, soldOut } = product;
  const { addToCart, openBag } = useStore();
  const navigate = useNavigate();
  const defaults = { size: sizes?.[0], scent: scents?.[0], colour: product.defaultColour ?? colours?.[0] };
  const [picked, setPicked] = useState(defaults);
  const [qty, setQty] = useState(1);
  const pick = (name) => (e) => setPicked({ ...picked, [name]: e.target.value });

  const add = (action) => {
    const options = { ...(colours && { Color: swatchNames[picked.colour] }), ...(scents && { Scent: picked.scent }), ...(sizes && { Size: picked.size }) };
    addToCart({ slug: product.slug, qty, options, ...(action === "gift" && { gift: { "Gift packaging": "Gift box" } }) });
    if (action === "buy") navigate(paths.checkout);
    else if (action === "gift") navigate(paths.cart);
    else openBag({ name: product.title, img: product.img, meta: Object.values(options).join(", ") });
  };

  return (
    <form className="product--form" onSubmit={(e) => { e.preventDefault(); add(e.nativeEvent.submitter?.value); }}>
      {(sizes || scents || colours) && (
        <div className="variations">
          {sizes && (
            <fieldset className="option--group">
              <legend className="option--title">Size<span className="option--picked">: {picked.size}</span></legend>
              <div className="radio--list">
                {sizes.map((size) => <label className="radio--option" key={size}><input type="radio" name="size" value={size} checked={size === picked.size} onChange={pick("size")} /><span>{size}</span></label>)}
              </div>
            </fieldset>
          )}
          {scents && (
            <div className="option--group">
              <label className="option--title" htmlFor="scent">Scent<span className="option--picked">: {picked.scent}</span></label>
              <select className="select--field" id="scent" value={picked.scent} onChange={pick("scent")}>
                {scents.map((scent) => <option key={scent}>{scent}</option>)}
              </select>
            </div>
          )}
          {colours && (
            <fieldset className="option--group">
              <legend className="option--title">Color<span className="option--picked">: {swatchNames[picked.colour]}</span></legend>
              <div className="color--list">
                {colours.map((colour) => (
                  <label className="color--option" title={swatchNames[colour]} key={colour}><input type="radio" className="visually-hidden" name="color" value={colour} checked={colour === picked.colour} onChange={pick("colour")} /><span className={`swatch ${colour}`}></span><span className="visually-hidden">{swatchNames[colour]}</span></label>
                ))}
              </div>
            </fieldset>
          )}
          <button type="button" className="reset_variations" onClick={() => { setPicked(defaults); setQty(1); }}>Clear selection</button>
        </div>
      )}
      <div className="quantity--row">
        <div className="quantity">
          <label className="option--title" htmlFor="quantity">Quantity</label>
          <QuantityStepper value={qty} onChange={setQty} />
        </div>
        <WishButton product={product} className="wishlist--btn wishlist--link" size={25}><span>Add To Wishlist</span></WishButton>
      </div>
      <div className="product--actions">
        {soldOut ? <button type="button" className="btn--product" disabled>Out Of Stock</button> : (
          <>
            <button type="submit" value="cart" className="btn--product outline">Add To Cart</button>
            <button type="submit" value="buy" className="btn--product">Buy Now</button>
            <button type="submit" value="gift" className="btn--product outline gift"><img src={img("product/gift.svg")} width="22" height="20" alt="" /><span>Add As A Gift (<em>Gift Box Message And More</em>)</span></button>
          </>
        )}
      </div>
    </form>
  );
}

function Tabs() {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  // arrow keys move between the tabs
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    list.current.children[next].focus();
  };
  return (
    <div className="product--tabs">
      <div className="tab--list" role="tablist" aria-label="Product information" ref={list} onKeyDown={onKeyDown}>
        {tabs.map(({ key, label }, i) => (
          <button type="button" className="tab--item" role="tab" id={`tab-${key}`} aria-controls={`panel-${key}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} key={key} onClick={() => setActive(i)}>{label}</button>
        ))}
      </div>
      {tabs.map(({ key, points }, i) => (
        <div className="tab--panel" role="tabpanel" id={`panel-${key}`} aria-labelledby={`tab-${key}`} hidden={i !== active} key={key}>
          <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function Reviews() {
  const [reviews, setReviews] = useState(demoReviews);

  // TODO: send the review to the server; for now it is only added to this list
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { rating, author, review } = Object.fromEntries(new FormData(form));
    setReviews([{ id: Date.now(), name: author.trim() || "Guest", date: new Date().toISOString(), verified: false, stars: Number(rating), text: `“${review.trim()}”` }, ...reviews]);
    form.reset();
  };

  return (
    <section className="customer--reviews" id="reviews">
      <div className="container">
        <div className="title--wrapper" data-reveal="up">
          <span className="section--title">Customer Review</span>
          <h2 className="section--subtitle">A Decade Of Light,<br />Craft And Celebration</h2>
        </div>
        <div className="review--row summary">
          <div className="review--aside">
            <div className="review--score">
              <p className="score--value">4.9 /5</p>
              <Rating stars={5} />
              <p>(128 reviews)</p>
            </div>
          </div>
          <form className="review--main review--form" aria-labelledby="review-title" onSubmit={submit}>
            <div className="review--head">
              <h3 className="option--title" id="review-title">Write A Review</h3>
              <fieldset className="star--input">
                <legend className="visually-hidden">Your rating</legend>
                {[1, 2, 3, 4, 5].map((n) => <label key={n}><input type="radio" className="visually-hidden" name="rating" value={n} required /><span className="visually-hidden">{n} star{n > 1 && "s"}</span></label>)}
              </fieldset>
            </div>
            <div className="review--guest">
              <label className="visually-hidden" htmlFor="review-author">Your name</label>
              <input className="review--input" id="review-author" name="author" type="text" placeholder="Your Name" autoComplete="name" required />
              <label className="visually-hidden" htmlFor="review-email">Your email</label>
              <input className="review--input" id="review-email" name="email" type="email" placeholder="Your Email" autoComplete="email" required />
            </div>
            <label className="visually-hidden" htmlFor="review-text">Your review</label>
            <textarea className="review--input" id="review-text" name="review" rows="2" placeholder="Share Your Experience With This Product" required></textarea>
            <button type="submit" className="btn--solid small">Submit</button>
          </form>
        </div>
        {reviews.map((review) => (
          <article className="review--row" key={review.id}>
            <div className="review--aside">
              <span className="review--avatar" aria-hidden="true">{review.name[0]}</span>
              <div className="review--who">
                <h3 className="review--name">{review.name}</h3>
                <p className="review--meta">
                  <time dateTime={review.date}>{formatDate(review.date)}</time>
                  {review.verified && <span className="review--verified"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.5" /><path d="m5.2 8.2 1.9 1.9 3.7-3.9" /></svg>Verified owner</span>}
                </p>
              </div>
            </div>
            <div className="review--main">
              <Rating stars={review.stars} className="small" />
              <p className="review--text">{review.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Product() {
  const { slug } = useParams();
  const product = Object.hasOwn(catalog, slug) && catalog[slug];
  if (!product) return <NotFound />;

  return (
    <Page title={product.title}>
      {/* PRODUCT */}
      <section className="product--details" id="product">
        <div className="container">
          <div className="product--row">
            <Gallery product={product} />
            <div className="product--info">
              <div className="info--head">
                <Breadcrumb items={[["Home", "/"], [categoryTitle(product.collection), paths.category(product.collection)], [product.title]]} className="large" />
                <h1 className="product--title">{product.title}</h1>
                <Link to="#reviews" replace className="rating--row"><Rating stars={5} className="gold" /><span>(128 reviews)</span></Link>
                <p className="product--price">AED {product.price}{product.old && <del><span className="visually-hidden">Was: </span>AED {product.old}</del>}</p>
              </div>
              <p className="product--text">{product.text}</p>
              <ProductForm product={product} />
              <Tabs />
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      {/* YOU MAY ALSO LIKE */}
      <section className="related--products" id="related">
        <div className="container">
          <div className="title--wrapper" data-reveal="up">
            <h2 className="section--subtitle">You May Also Like</h2>
          </div>
          <Carousel className="related--carousel" label="You may also like" itemName="products" reveal="fade" speed={1200} slidesPerView={1.15} breakpoints={relatedBreakpoints} delay={3600} gap>
            {relatedProducts.map((related) => <SwiperSlide key={related}><ProductCard slug={related} /></SwiperSlide>)}
          </Carousel>
        </div>
      </section>

      {/* USPS */}
      <section className="product--usps" aria-label="Why shop with us">
        <div className="usps--bg" aria-hidden="true"><img src={img("product/usps-bg.webp")} width="1920" height="242" alt="" loading="lazy" /></div>
        <div className="container">
          <ul className="usp--list">
            {usps.map(([icon, w, h, title]) => <li data-reveal="up" key={icon}><img src={img(`product/${icon}.svg`)} width={w} height={h} alt="" loading="lazy" /><span>{title}</span></li>)}
          </ul>
        </div>
      </section>
    </Page>
  );
}

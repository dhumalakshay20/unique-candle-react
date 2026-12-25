import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useStore } from "../context/store.js";
import { catalog, categoryTitle, swatchNames } from "../data/catalog.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";
import { Icon } from "./Icons.jsx";
import WishButton from "./WishButton.jsx";

// runs fit(element) on every size change of the element and once the fonts are in
const useFit = (fit) => {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    const observer = new ResizeObserver(() => fit(element));
    observer.observe(element);
    let active = true;
    document.fonts?.ready.then(() => active && fit(element));
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [fit]);
  return ref;
};

// PRICE: beside the title when it fits, else .is-stacked lines it up on the left
const fitPrice = (head) => {
  if (!head.clientWidth) return;
  head.classList.remove("is-stacked");
  const [heading, pricing] = head.children;
  head.classList.toggle("is-stacked", pricing.getBoundingClientRect().top > heading.getBoundingClientRect().top + 1);
};

// OPTION ROWS: always one line — options that don't fit are hidden (never the picked one) and counted into "+ N more".
// Measured on the DOM: how many fit depends on the text widths, so React leaves `hidden` and the count to this function
const fitOptions = (list) => {
  if (!list.clientWidth) return;
  const options = [...list.querySelectorAll(".card--choice")];
  const more = list.querySelector(".card--more");
  const link = more.firstElementChild;
  const setMore = (count) => {
    more.hidden = !count;
    link.textContent = `+ ${count} more`;
    link.setAttribute("aria-label", link.dataset.label.replace("%d", count));
  };
  options.forEach((option) => { option.hidden = false; });
  setMore(0);
  let hidden = 0;
  for (let i = options.length - 1; i >= 0 && hidden < options.length - 1 && list.scrollWidth > list.clientWidth + 1; i--) {
    if (options[i].classList.contains("is-active")) continue;
    options[i].hidden = true;
    setMore(++hidden);
  }
};

function OptionRow({ type, label, options, picked, onPick, product, children }) {
  const list = useFit(fitOptions);
  const name = options.find((option) => option.value === picked).label;
  return (
    <div className={`card--group ${type}`}>
      <p className="card--group-label">{label}<span className="card--picked"> · <strong>{name}</strong></span></p>
      <ul className="card--choices" role="radiogroup" aria-label={label} ref={list}>
        {options.map((option) => (
          <li
            key={option.value}
            className={`card--choice${option.value === picked ? " is-active" : ""}`}
            role="radio"
            tabIndex={0}
            aria-checked={option.value === picked}
            title={type === "colour" ? option.label : undefined}
            onClick={() => onPick(option.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              onPick(option.value);
            }}
          >
            {children(option)}
          </li>
        ))}
        <li className="card--more" role="none"><Link to={paths.product(product.slug)} data-label={`See %d more ${type}s of ${product.title}`} /></li>
      </ul>
    </div>
  );
}

// PRODUCT CARD (one card everywhere: home sliders, shop grid, related products, wishlist)
export default function ProductCard({ slug }) {
  const product = catalog[slug];
  const { title, price, old, colours, scents, sizes, soldOut } = product;
  const { addToCart, openBag } = useStore();
  const [colour, setColour] = useState(product.defaultColour ?? colours?.[0]);
  const [scent, setScent] = useState(scents?.[0]);
  const [size, setSize] = useState(sizes?.[0]);
  const head = useFit(fitPrice);
  const url = paths.product(slug);
  const collection = categoryTitle(product.collection);

  const add = () => {
    const options = { ...(colours && { Color: swatchNames[colour] }), ...(scents && { Scent: scent }), ...(sizes && { Size: size }) };
    addToCart({ slug, options });
    openBag({ name: title, img: product.img, meta: Object.values(options).join(", ") });
  };

  return (
    <article className="product--card">
      <div className="card--media">
        <Link to={url} className="img--box" tabIndex={-1} aria-hidden="true">
          <img src={img(product.img)} width={product.w} height={product.h} alt={product.alt} loading="lazy" className={product.photo && "is-photo"} />
        </Link>
        {soldOut ? <span className="card--badge out">Out of stock</span>
          : product.badge ? <span className="card--badge">{product.badge}</span>
            : old && <span className="card--badge" data-sale="">−{Math.round((1 - price / old) * 100)}%</span>}
        <WishButton product={product} className="card--wish wishlist--btn" />
      </div>
      <div className="card--body">
        <div className="card--head" ref={head}>
          <div className="card--heading">
            <h3 className="card--title"><Link to={url}>{title}</Link></h3>
            <p className="card--text">{product.text}</p>
          </div>
          <div className="card--pricing">
            <p className="card--price">
              <span><span className="visually-hidden">Price: </span>{price} AED</span>
              {old && <del><span className="visually-hidden">Was: </span>{old} AED</del>}
            </p>
            {old && <span className="card--save">Save {old - price}</span>}
          </div>
        </div>
        {colours && (
          <OptionRow type="colour" label="Colour" product={product} picked={colour} onPick={setColour} options={colours.map((value) => ({ value, label: swatchNames[value] }))}>
            {(option) => <><span className={`swatch ${option.value}`}></span><span className="visually-hidden">{option.label}</span></>}
          </OptionRow>
        )}
        {scents && (
          <div className="card--group scent">
            <p className="card--group-label">Scent</p>
            <select className="card--select" aria-label="Scent" value={scent} onChange={(e) => setScent(e.target.value)}>
              {scents.map((name) => <option key={name}>{name}</option>)}
            </select>
          </div>
        )}
        {sizes && (
          <OptionRow type="size" label="Size" product={product} picked={size} onPick={setSize} options={sizes.map((value) => ({ value, label: value }))}>
            {(option) => option.label}
          </OptionRow>
        )}
        <div className="card--actions">
          {soldOut ? <button type="button" className="card--cart disabled" disabled>Out of stock</button>
            : <button type="button" className="card--cart" onClick={add}><Icon name="bag" />Add to bag</button>}
          <Link to={paths.category(product.collection)} className="card--collection">View the {collection} collection</Link>
        </div>
      </div>
    </article>
  );
}

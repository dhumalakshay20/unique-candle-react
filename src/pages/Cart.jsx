import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import BlockLayout from "../components/BlockLayout.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { Icon } from "../components/Icons.jsx";
import ItemDetails from "../components/ItemDetails.jsx";
import Page from "../components/Page.jsx";
import TextInput from "../components/TextInput.jsx";
import WooStyles from "../components/WooStyles.jsx";
import { useStore } from "../context/store.js";
import { money } from "../data/catalog.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";

const styles = ["woocommerce-layout", "woocommerce", "blocks-base", "blocks-cart"];
const emptyActions = [{ label: "Browse the shop", to: paths.shop }, { label: "View wishlist", to: paths.wishlist, outline: true }];

function CartRow({ line }) {
  const { setQty, removeLine } = useStore();
  const [draft, setDraft] = useState(null); // text while typing, checked on blur
  const { product, id, qty } = line;
  const { title, price, old } = product;
  const url = paths.product(product.slug);
  const button = "wc-block-components-quantity-selector__button";
  const commit = () => {
    if (draft !== null) setQty(id, Number.parseInt(draft, 10));
    setDraft(null);
  };

  return (
    <tr className="wc-block-cart-items__row">
      <td className="wc-block-cart-item__image"><Link to={url} tabIndex={-1} aria-hidden="true"><img src={img(product.img)} width={product.w} height={product.h} alt="" /></Link></td>
      <td className="wc-block-cart-item__product">
        <div className="wc-block-cart-item__wrap">
          <Link className="wc-block-components-product-name" to={url}>{title}</Link>
          <div className="wc-block-cart-item__prices">
            <span className="price wc-block-components-product-price">
              {old && <><span className="visually-hidden">Previous price:</span><del className="wc-block-components-product-price__regular">{money(old)}</del> <span className="visually-hidden">Discounted price:</span></>}
              <ins className={`wc-block-components-product-price__value${old ? " is-discounted" : ""}`}>{money(price)}</ins>
            </span>
          </div>
          <ItemDetails item={line} />
          <div className="wc-block-cart-item__quantity">
            <div className="wc-block-components-quantity-selector">
              <button type="button" className={`${button} ${button}--minus`} disabled={qty === 1} aria-label={`Reduce quantity of ${title}`} onClick={() => setQty(id, qty - 1)}>−</button>
              <input className="wc-block-components-quantity-selector__input" type="number" step="1" min="1" max="99" value={draft ?? qty} aria-label={`Quantity of ${title} in your cart.`} onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === "Enter" && commit()} />
              <button type="button" className={`${button} ${button}--plus`} disabled={qty === 99} aria-label={`Increase quantity of ${title}`} onClick={() => setQty(id, qty + 1)}>＋</button>
            </div>
            <button type="button" className="wc-block-cart-item__remove-link" aria-label={`Remove ${title} from cart`} onClick={() => removeLine(id)}><Icon name="trash" width="24" height="24" /></button>
          </div>
        </div>
      </td>
      <td className="wc-block-cart-item__total">
        <div className="wc-block-cart-item__total-price-and-sale-badge-wrapper">
          <span className="price wc-block-components-product-price"><span className="wc-block-formatted-money-amount wc-block-components-formatted-money-amount wc-block-components-product-price__value">{money(price * qty)}</span></span>
          {old && <div className="wc-block-components-sale-badge">Save <span>{money((old - price) * qty)}</span></div>}
        </div>
      </td>
    </tr>
  );
}

// TODO: check the code on the server. No coupons exist in this demo, so every code is refused
function Coupon() {
  const [code, setCode] = useState("");
  const [refused, setRefused] = useState("");
  return (
    <div className="wc-block-components-totals-wrapper">
      <div className="wc-block-components-totals-coupon wc-block-components-panel">
        <div className="wc-block-components-panel__button">Add coupons</div>
        <div className="wc-block-components-panel__content">
          <div className="wc-block-components-totals-coupon__content">
            <form className="wc-block-components-totals-coupon__form" onSubmit={(e) => { e.preventDefault(); setRefused(code.trim()); }}>
              <TextInput id="coupon" label="Enter code" className="wc-block-components-totals-coupon__input" autoComplete="off" onChange={(e) => { setCode(e.target.value); setRefused(""); }} />
              <button type="submit" className="wc-block-components-button wp-element-button wc-block-components-totals-coupon__button contained" disabled={!code.trim()}><span className="wc-block-components-button__text">Apply</span></button>
            </form>
            {refused && <p className="form--notice error" role="alert">Coupon “{refused}” does not exist.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

// phones: a copy stays pinned to the bottom until the real button is on screen
function CheckoutButton() {
  const container = useRef(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting && entry.boundingClientRect.top > 0));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  const link = <Link to={paths.checkout} className="wc-block-components-button wp-element-button wc-block-cart__submit-button contained"><span className="wc-block-components-button__text">Proceed to Checkout</span></Link>;
  return (
    <div className="wc-block-cart__submit">
      <div className="wc-block-cart__submit-container" ref={container}>{link}</div>
      {pinned && <div className="wc-block-cart__submit-container wc-block-cart__submit-container--sticky">{link}</div>}
    </div>
  );
}

function CartContent() {
  const { lines, subtotal } = useStore();
  if (!lines.length) return <EmptyState icon="bag" title="Your cart is empty" text="Find a candle you love and it will be waiting for you here." actions={emptyActions} />;
  return (
    <BlockLayout block="cart">
      <div className="wc-block-components-main wc-block-cart__main">
        <table className="wc-block-cart-items">
          <caption className="visually-hidden">Products in cart</caption>
          <thead>
            <tr className="wc-block-cart-items__header">
              <th scope="col" className="wc-block-cart-items__header-image"><span>Product</span></th>
              <th scope="col" className="wc-block-cart-items__header-product"><span>Details</span></th>
              <th scope="col" className="wc-block-cart-items__header-total"><span>Total</span></th>
            </tr>
          </thead>
          <tbody>{lines.map((line) => <CartRow line={line} key={line.id} />)}</tbody>
        </table>
      </div>
      <div className="wc-block-components-sidebar wc-block-cart__sidebar">
        <div className="wp-block-woocommerce-cart-order-summary-block">
          <h2 className="wc-block-cart__totals-title">Cart totals</h2>
          <Coupon />
          <div className="wc-block-components-totals-wrapper">
            <div className="wc-block-components-totals-item"><span className="wc-block-components-totals-item__label">Subtotal</span><span className="wc-block-components-totals-item__value">{money(subtotal)}</span></div>
          </div>
          <div className="wc-block-components-totals-wrapper">
            <div className="wc-block-components-totals-item wc-block-components-totals-footer-item"><span className="wc-block-components-totals-item__label">Estimated total</span><div className="wc-block-components-totals-item__value">{money(subtotal)}</div></div>
          </div>
        </div>
        <CheckoutButton />
      </div>
    </BlockLayout>
  );
}

export default function Cart() {
  return (
    <WooStyles names={styles}>
      <Page title="Cart" smooth={false} newsletter={false} bodyClass="woocommerce-cart woocommerce-page">
        <section className="woo--page" id="woo-page">
          <div className="container">
            <div className="woo--head">
              <Breadcrumb items={[["Home", "/"], ["Cart"]]} className="large" />
              <h1 className="woo--title">Cart</h1>
            </div>
            <div className="woo--content"><CartContent /></div>
          </div>
        </section>
      </Page>
    </WooStyles>
  );
}

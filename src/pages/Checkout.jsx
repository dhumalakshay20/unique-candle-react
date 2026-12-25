import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import BlockLayout from "../components/BlockLayout.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import { Icon } from "../components/Icons.jsx";
import ItemDetails from "../components/ItemDetails.jsx";
import Page from "../components/Page.jsx";
import TextInput from "../components/TextInput.jsx";
import WooStyles from "../components/WooStyles.jsx";
import { useStore } from "../context/store.js";
import { money } from "../data/catalog.js";
import { SHIPPING_COST, payments } from "../data/demo.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";

const styles = ["woocommerce-layout", "woocommerce", "blocks-base", "blocks-checkout"];
const emirates = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"];
const addressFields = [
  { name: "country", label: "Country/Region", options: ["United Arab Emirates"] },
  { name: "first_name", label: "First name", autoComplete: "given-name", required: true },
  { name: "last_name", label: "Last name", autoComplete: "family-name", required: true },
  { name: "address_1", label: "Address", autoComplete: "address-line1", required: true },
  { name: "address_2", label: "Apartment, suite, etc. (optional)", autoComplete: "address-line2" },
  { name: "city", label: "City", autoComplete: "address-level2", required: true },
  { name: "state", label: "Emirate", options: emirates },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true },
];

function Select({ id, name, label, options, defaultValue }) {
  return (
    <div className={`wc-block-components-address-form__${name} wc-block-components-${name}-input`}>
      <div className="wc-blocks-components-select">
        <div className="wc-blocks-components-select__container">
          <label className="wc-blocks-components-select__label" htmlFor={id}>{label}</label>
          <select className="wc-blocks-components-select__select" id={id} name={id} defaultValue={defaultValue}>
            {options.map((option) => <option key={option}>{option}</option>)}
          </select>
          <svg className="wc-blocks-components-select__expand" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.5 11.6 12 16l-5.5-4.4.9-1.2L12 14l4.5-3.6 1 1.2z" /></svg>
        </div>
      </div>
    </div>
  );
}

// type: shipping | billing — field names are prefixed with it
function AddressForm({ type, address }) {
  return (
    <div className="wc-block-components-address-form" id={type}>
      {addressFields.map(({ name, options, ...rest }) => {
        const id = `${type}_${name}`;
        return options
          ? <Select key={name} id={id} name={name} options={options} defaultValue={address?.[name]} {...rest} />
          : <TextInput key={name} id={id} className={`wc-block-components-address-form__${name}`} defaultValue={address?.[name]} {...rest} autoComplete={`${type} ${rest.autoComplete}`} />;
      })}
    </div>
  );
}
const readAddress = (data, type) => Object.fromEntries(addressFields.map(({ name }) => [name, data.get(`${type}_${name}`).trim()]));

function Step({ id, className, title, legend = title, description, aside, children }) {
  return (
    <fieldset className={`wc-block-components-checkout-step ${className}`} id={id}>
      <legend className="visually-hidden">{legend}</legend>
      <div className="wc-block-components-checkout-step__heading"><h2 className="wc-block-components-title wc-block-components-checkout-step__title">{title}</h2>{aside && <span className="wc-block-components-checkout-step__heading-content">{aside}</span>}</div>
      <div className="wc-block-components-checkout-step__container">
        {description && <p className="wc-block-components-checkout-step__description">{description}</p>}
        <div className="wc-block-components-checkout-step__content">{children}</div>
      </div>
    </fieldset>
  );
}

function Checkbox({ id, label, ...rest }) {
  return (
    <div className="wc-block-components-checkbox"><label htmlFor={id}><input id={id} className="wc-block-components-checkbox__input" type="checkbox" {...rest} /><svg className="wc-block-components-checkbox__mark" viewBox="0 0 24 20" aria-hidden="true"><path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" /></svg><span className="wc-block-components-checkbox__label">{label}</span></label></div>
  );
}

// printed twice like WooCommerce's block does: sidebar (desktop) and above "Place Order" (mobile)
function OrderSummary() {
  const { lines, subtotal } = useStore();
  const total = (label, amount) => <><span className="wc-block-components-totals-item__label">{label}</span><span className="wc-block-components-totals-item__value">{money(amount)}</span></>;
  return (
    <>
      <div className="wc-block-components-totals-wrapper">
        <div className="wc-block-components-order-summary is-large">
          <div className="wc-block-components-order-summary__content">
            {lines.map((line) => {
              const { product, qty, id } = line;
              return (
                <div className="wc-block-components-order-summary-item" key={id}>
                  <div className="wc-block-components-order-summary-item__image">
                    <div className="wc-block-components-order-summary-item__quantity"><span aria-hidden="true">{qty}</span><span className="visually-hidden">{qty} in cart</span></div>
                    <img src={img(product.img)} width={product.w} height={product.h} alt="" />
                  </div>
                  <div className="wc-block-components-order-summary-item__description">
                    <h3 className="wc-block-components-product-name">{product.title}</h3>
                    <ItemDetails item={line} />
                  </div>
                  <div className="wc-block-components-order-summary-item__total-price">
                    <span className="price wc-block-components-product-price"><span className="wc-block-components-product-price__value">{money(product.price * qty)}</span></span>
                    {product.old && <div className="wc-block-components-sale-badge">Save {money((product.old - product.price) * qty)}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="wc-block-components-totals-wrapper">
        <div className="wc-block-components-totals-item">{total("Subtotal", subtotal)}</div>
        <div className="wc-block-components-totals-item">{total("Flat rate", SHIPPING_COST)}</div>
      </div>
      <div className="wc-block-components-totals-wrapper">
        <div className="wc-block-components-totals-item wc-block-components-totals-footer-item">{total("Total", subtotal + SHIPPING_COST)}</div>
      </div>
    </>
  );
}

function PaymentOptions({ value, onChange }) {
  const keys = Object.keys(payments);
  const control = "wc-block-components-radio-control";
  return (
    <div className={`${control} ${control}--highlight-checked${value === keys[0] ? ` ${control}--highlight-checked--first-selected` : ""}${value === keys.at(-1) ? ` ${control}--highlight-checked--last-selected` : ""}`}>
      {keys.map((key) => {
        const on = key === value;
        return (
          <div className={`${control}-accordion-option${on ? ` ${control}-accordion-option--checked-option-highlighted` : ""}`} key={key}>
            <label className={`${control}__option${on ? ` ${control}__option-checked` : ""}`} htmlFor={`payment-${key}`}>
              <input id={`payment-${key}`} className={`${control}__input`} type="radio" name="payment" value={key} checked={on} onChange={() => onChange(key)} />
              <span className={`${control}__option-layout`}><span className={`${control}__label-group`}><span className={`${control}__label`}>{payments[key].label}</span></span></span>
            </label>
            <div className={`${control}-accordion-content`} hidden={!on}>{payments[key].text}</div>
          </div>
        );
      })}
    </div>
  );
}

function CheckoutForm() {
  const { account, addresses, placeOrder } = useStore();
  const navigate = useNavigate();
  const [sameBilling, setSameBilling] = useState(true);
  const [payment, setPayment] = useState("cod");
  const [withNote, setWithNote] = useState(false);
  const placed = useRef(false);

  // TODO: create the order and take the payment on the server
  const submit = (e) => {
    e.preventDefault();
    if (placed.current) return; // double click
    placed.current = true;
    const data = new FormData(e.currentTarget);
    const address = readAddress(data, "shipping");
    const no = placeOrder({ email: data.get("email"), address, billing: sameBilling ? address : readAddress(data, "billing"), payment, note: data.get("note")?.trim() || "" });
    navigate(paths.order(no), { replace: true });
  };

  return (
    <form className="wc-block-components-form wc-block-checkout__form" aria-label="Checkout" onSubmit={submit}>
      <Step id="contact-fields" className="wc-block-checkout__contact-fields" title="Contact information" description="We'll use this email to send you details and updates about your order." aside={!account && <Link to={paths.account}>Log in</Link>}>
        <TextInput id="email" label="Email address" type="email" className="wc-block-components-address-form__email" autoComplete="email" defaultValue={account?.email} required />
        {!account && <p className="wc-block-checkout__guest-checkout-notice">You are currently checking out as a guest.</p>}
      </Step>

      <Step id="shipping-fields" className="wc-block-checkout__shipping-fields" title="Shipping address" description="Enter the address where you want your order delivered.">
        <AddressForm type="shipping" address={account && addresses.shipping} />
        <Checkbox id="same-billing" label="Use same address for billing" checked={sameBilling} onChange={(e) => setSameBilling(e.target.checked)} />
      </Step>

      {!sameBilling && (
        <Step id="billing-fields" className="wc-block-checkout__billing-fields" title="Billing address" description="Enter the billing address that matches your payment method.">
          <AddressForm type="billing" address={account && addresses.billing} />
        </Step>
      )}

      <Step id="shipping-option" className="wc-block-checkout__shipping-option" title="Shipping options">
        <div className="wc-block-components-radio-control wc-block-components-radio-control--highlight-checked wc-block-components-radio-control--highlight-checked--first-selected wc-block-components-radio-control--highlight-checked--last-selected">
          <label className="wc-block-components-radio-control__option wc-block-components-radio-control__option-checked wc-block-components-radio-control__option--checked-option-highlighted" htmlFor="flat-rate">
            <input id="flat-rate" className="wc-block-components-radio-control__input" type="radio" name="shipping" value="flat_rate" defaultChecked />
            <span className="wc-block-components-radio-control__option-layout"><span className="wc-block-components-radio-control__label-group"><span className="wc-block-components-radio-control__label">Flat rate</span><span className="wc-block-components-radio-control__secondary-label">{money(SHIPPING_COST)}</span></span></span>
          </label>
        </div>
      </Step>

      <Step id="payment-method" className="wc-block-checkout__payment-method" title="Payment options">
        <PaymentOptions value={payment} onChange={setPayment} />
      </Step>

      <fieldset className="wc-block-components-checkout-step wc-block-checkout__order-notes" id="order-notes">
        <legend className="visually-hidden">Order note</legend>
        <div className="wc-block-checkout__add-note">
          <Checkbox id="add-note" label="Add a note to your order" checked={withNote} onChange={(e) => setWithNote(e.target.checked)} />
          {withNote && <textarea className="wc-block-components-textarea" name="note" rows="3" aria-label="Order note" placeholder="Notes about your order, e.g. special notes for delivery."></textarea>}
        </div>
      </fieldset>

      <div className="wc-block-checkout__terms">By proceeding with your purchase you agree to our <Link to={paths.returns}>Terms and Conditions</Link> and <Link to={paths.privacy}>Privacy Policy</Link></div>

      {/* mobile order summary */}
      <div className="wp-block-woocommerce-checkout-order-summary-block checkout-order-summary-block-fill-wrapper">
        <h2 className="wc-block-components-title">Order summary</h2>
        <div className="checkout-order-summary-block-fill"><OrderSummary /></div>
      </div>

      <div className="wc-block-checkout__actions">
        <div className="wc-block-checkout__actions_row wc-block-checkout__actions_row--with-return-to-cart">
          <Link to={paths.cart} className="wc-block-components-checkout-return-to-cart-button"><Icon name="back" width="24" height="24" />Return to Cart</Link>
          <button type="submit" className="wc-block-components-button wp-element-button wc-block-components-checkout-place-order-button contained"><span className="wc-block-components-checkout-place-order-button__text">Place Order</span></button>
        </div>
      </div>
    </form>
  );
}

export default function Checkout() {
  const { lines } = useStore();
  // an empty cart has nothing to check out. Decided when the page opens: placing the order empties the cart too
  const [empty] = useState(!lines.length);
  if (empty) return <Navigate to={paths.cart} replace />;
  return (
    <WooStyles names={styles}>
      <Page title="Checkout" smooth={false} newsletter={false} bodyClass="woocommerce-checkout woocommerce-page">
        <section className="woo--page" id="woo-page">
          <div className="container">
            <div className="woo--head">
              <Breadcrumb items={[["Home", "/"], ["Checkout"]]} className="large" />
              <h1 className="woo--title">Checkout</h1>
            </div>
            <div className="woo--content">
              <BlockLayout block="checkout">
                <div className="wc-block-components-main wc-block-checkout__main"><CheckoutForm /></div>
                {/* desktop order summary */}
                <div className="wc-block-components-sidebar wc-block-checkout__sidebar is-sticky is-large">
                  <div className="wp-block-woocommerce-checkout-order-summary-block">
                    <div className="wc-block-components-checkout-order-summary__title"><h2 className="wc-block-components-checkout-order-summary__title-text">Order summary</h2></div>
                    <div className="wc-block-components-checkout-order-summary__content is-open"><OrderSummary /></div>
                  </div>
                </div>
              </BlockLayout>
            </div>
          </div>
        </section>
      </Page>
    </WooStyles>
  );
}

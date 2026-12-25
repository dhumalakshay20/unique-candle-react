import { Link, useSearchParams } from "react-router";
import Address from "../components/Address.jsx";
import { Icon } from "../components/Icons.jsx";
import Page from "../components/Page.jsx";
import WooStyles from "../components/WooStyles.jsx";
import { useStore } from "../context/store.js";
import { catalog, money } from "../data/catalog.js";
import { formatDate } from "../data/content.js";
import { orderTotals, payments } from "../data/demo.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";
import NotFound from "./NotFound.jsx";

const styles = ["woocommerce-layout", "woocommerce"];

const Meta = ({ lines, className = "" }) => (
  <ul className={`wc-item-meta ${className}`.trim()}>
    {Object.entries(lines).map(([name, value]) => <li key={name}><strong className="wc-item-meta-label">{name}:</strong> <p>{value}</p></li>)}
  </ul>
);

// ORDER RECEIVED — ?order=1025; add &state=failed to see the failed payment design
export default function OrderReceived() {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const order = params.has("order") ? orders.find(({ no }) => String(no) === params.get("order")) : orders[0];
  if (!order) return <NotFound />;

  const failed = params.get("state") === "failed";
  const { subtotal, total } = orderTotals(order);
  const messages = order.items.map((item) => item.gift?.["Gift message"]).filter(Boolean);
  const totals = [
    ["cart_subtotal", "Subtotal", money(subtotal)],
    ["shipping", "Shipping", order.shipping ? <>{money(order.shipping)} <small className="shipped_via">via Flat rate</small></> : "Free"],
    ["order_total", "Total", money(total)],
    ["payment_method", "Payment method", payments[order.payment].label],
  ];

  return (
    <WooStyles names={styles}>
      <Page title="Thank You" smooth={false} newsletter={false} bodyClass="woocommerce-checkout woocommerce-order-received woocommerce-page">
        <section className="woo--page is-received" id="woo-page">
          <div className="container">
            <div className="woo--content">
              <div className="woocommerce">
                <div className="woocommerce-order thanks--page">
                  {failed ? (
                    <div className="thanks--hero is-failed">
                      <h1 className="thanks--title">Payment Failed</h1>
                      <p className="thanks--text">Unfortunately your order cannot be processed as the originating bank/merchant has declined your transaction. Please attempt your purchase again.</p>
                      <p className="thanks--actions">
                        <Link to={paths.checkout} className="btn--solid small">Pay</Link>{" "}
                        <Link to={paths.account} className="btn--solid small thanks--ghost">My account</Link>
                      </p>
                    </div>
                  ) : (
                    <div className="thanks--hero">
                      <span className="thanks--tick" aria-hidden="true"><Icon name="tick" stroke={1.8} /></span>
                      <h1 className="thanks--title">Thank You</h1>
                      <p className="thanks--text">Your order has been received.</p>
                      <ul className="thanks--meta">
                        <li>Order number: <strong>{order.no}</strong></li>
                        <li>Order date: <strong>{formatDate(order.date)}</strong></li>
                      </ul>
                    </div>
                  )}

                  <div className="thanks--grid">
                    <section className="thanks--card thanks--details">
                      <h2 className="thanks--card-title">Order details</h2>
                      <ul className="thanks--items">
                        {order.items.map((item, i) => {
                          const product = catalog[item.slug];
                          return (
                            <li className="thanks--item" key={i}>
                              <span className="thanks--img"><Link to={paths.product(item.slug)} tabIndex={-1} aria-hidden="true"><img src={img(product.img)} width={product.w} height={product.h} alt="" /></Link></span>
                              <div className="thanks--info">
                                <p className="thanks--name"><Link to={paths.product(item.slug)}>{product.title}</Link> <span className="product-quantity">&times;&nbsp;{item.qty}</span></p>
                                {Object.keys(item.options).length > 0 && <Meta lines={item.options} />}
                                {item.gift && <Meta lines={item.gift} className="thanks--gift" />}
                              </div>
                              <span className="thanks--price">{money(item.price * item.qty)}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </section>

                    <aside className="thanks--side">
                      <section className="thanks--card thanks--summary">
                        <h2 className="thanks--card-title">Order summary</h2>
                        <dl className="thanks--totals">
                          {totals.map(([key, label, value]) => <div className={`thanks--row is-${key}`} key={key}><dt>{label}</dt><dd>{value}</dd></div>)}
                        </dl>
                        {!failed && order.payment === "cod" && <div className="thanks--note"><p>{payments.cod.text}</p></div>}
                        <Link className="btn--solid thanks--continue" to={paths.shop}>Continue Shopping</Link>
                      </section>
                      <section className="woocommerce-customer-details">
                        <h2>Shipping address</h2>
                        <Address value={order.address} />
                      </section>
                      {messages.length > 0 && (
                        <section className="thanks--card uc-thankyou-gift">
                          <h2 className="thanks--card-title">Your gift message</h2>
                          {messages.map((message, i) => <p key={i}>{message}</p>)}
                        </section>
                      )}
                    </aside>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Page>
    </WooStyles>
  );
}

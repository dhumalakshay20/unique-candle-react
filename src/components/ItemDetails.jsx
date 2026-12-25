import { Fragment } from "react";

// options as WooCommerce's blocks print them: "Color: Burgundy / Scent: Floral"
export default function ItemDetails({ item }) {
  const entries = Object.entries({ ...item.options, ...item.gift });
  if (!entries.length) return null;
  return (
    <div className="wc-block-components-product-metadata"><div className="wc-block-components-product-details">
      {entries.map(([name, value], i) => (
        <Fragment key={name}><span><span className="wc-block-components-product-details__name">{name}: </span><span className="wc-block-components-product-details__value">{value}</span>{i < entries.length - 1 && <span aria-hidden="true"> / </span>}</span> </Fragment>
      ))}
    </div></div>
  );
}

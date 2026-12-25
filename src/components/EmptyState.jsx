import { Link } from "react-router";
import { newInStore } from "../data/catalog.js";
import { paths } from "../data/paths.js";
import { Icon } from "./Icons.jsx";
import ProductCard from "./ProductCard.jsx";

// EMPTY CART / WISHLIST: icon, title, text, buttons { label, to, outline }, then a "New in store" grid
export default function EmptyState({ icon, title, text, actions }) {
  return (
    <>
      <div className="empty--box">
        <span className="empty--icon" aria-hidden="true"><Icon name={icon} stroke={1.2} /></span>
        <h2 className="empty--title">{title}</h2>
        <p className="empty--text">{text}</p>
        <div className="empty--actions">
          {actions.map(({ label, to, outline }) => <Link key={label} to={to} className={`btn--product${outline ? " outline" : ""}`}>{label}</Link>)}
        </div>
      </div>
      <div className="empty--new">
        <div className="empty--head">
          <h2 className="empty--subtitle">New in store</h2>
          <Link to={paths.shop} className="empty--all">View all</Link>
        </div>
        <ul className="product--grid uc-products-grid">
          {newInStore.map((slug) => <li key={slug}><ProductCard slug={slug} /></li>)}
        </ul>
      </div>
    </>
  );
}

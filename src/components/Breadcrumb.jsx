import { Link } from "react-router";

// items: [label, to] — the last one (without a link) is the current page. className: white (dark heroes) | large
export default function Breadcrumb({ items, className }) {
  return (
    <nav className={`breadcrumb--nav ${className}`} aria-label="Breadcrumb">
      <ol className="breadcrumb">
        {items.map(([label, to]) => <li key={label} aria-current={to ? undefined : "page"}>{to ? <Link to={to}>{label}</Link> : label}</li>)}
      </ol>
    </nav>
  );
}

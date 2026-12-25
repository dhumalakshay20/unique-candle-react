import { useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Page from "../components/Page.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { filterGroups, filterProducts, pickedFilters, sortOptions, valueLabel } from "../data/filters.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";
import { scrollToTarget } from "../lib/motion.js";
import { useMediaQuery } from "../lib/useMediaQuery.js";

const PER_PAGE = 9;
const popover = { popoverTarget: "filters-panel" };

// 1 2 3 … 8: first, last and the neighbours of the current page; null = ellipsis
const pageNumbers = (current, last) => {
  const start = Math.min(Math.max(current - 1, 1), Math.max(last - 2, 1));
  const shown = [...new Set([1, start, start + 1, start + 2, last])].filter((n) => n <= last).sort((a, b) => a - b);
  return shown.flatMap((n, i) => (i && n - shown[i - 1] > 1 ? [null, n] : [n]));
};

function Pagination({ page, last, link, onClick }) {
  if (last < 2) return null;
  const arrow = <img src={img("shop/arrow-right.svg")} width="53" height="53" alt="" />;
  const step = (to, name, label) => (to < 1 || to > last
    ? <span className={`page--arrow ${name} is-disabled`} aria-hidden="true">{arrow}</span>
    : <Link {...link(to)} onClick={onClick} className={`page--arrow ${name}`} aria-label={label}>{arrow}</Link>);
  return (
    <nav className="pagination" aria-label="Product pages">
      {step(page - 1, "prev", "Previous page")}
      <ol>
        {pageNumbers(page, last).map((n, i) => (
          <li key={n ?? `gap-${i}`}>{n === null ? <span>...</span> : <Link {...link(n)} onClick={onClick} aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`}>{n}</Link>}</li>
        ))}
      </ol>
      {step(page + 1, "next", "Next page")}
    </nav>
  );
}

function FilterGroup({ group, picked, onToggle }) {
  const [open, setOpen] = useState(true);
  const title = group.title ?? "Products";
  return (
    <fieldset className={`filter--group${group.title ? "" : " no--title"}`}>
      <legend className="visually-hidden">{title}</legend>
      <button type="button" className="filter--toggle" aria-expanded={open} aria-controls={`filter-${group.key}`} onClick={() => setOpen(!open)}>
        <span className={group.title ? undefined : "visually-hidden"}>{title}</span>
        <img src={img("shop/chevron.svg")} width="10" height="19" alt="" />
      </button>
      <div className="filter--options" id={`filter-${group.key}`}>
        <ul>
          {group.options.map(({ value, label, count, swatch }) => (
            <li key={value}>
              <label className="filter--option">
                <input type="checkbox" checked={value ? picked.includes(value) : !picked.length} onChange={() => onToggle(group.key, value)} />
                <span className="option--label">{swatch && <span className={`swatch ${swatch}`} aria-hidden="true"></span>}{label}{group.count && ` (${count})`}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </fieldset>
  );
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const { key } = useLocation();
  const mobile = useMediaQuery("(max-width: 991.98px)");
  const productsBox = useRef(null);

  const picked = pickedFilters(params);
  const search = params.get("s")?.trim() ?? "";
  const orderby = params.get("orderby") in sortOptions ? params.get("orderby") : "";
  const products = filterProducts(picked, search, orderby);
  const last = Math.max(Math.ceil(products.length / PER_PAGE), 1);
  const page = Math.min(Math.max(Number.parseInt(params.get("page"), 10) || 1, 1), last);
  const start = (page - 1) * PER_PAGE;
  const shown = products.slice(start, start + PER_PAGE);

  // the scroll reveal only runs for the first list; later ones are shown straight away
  const [firstKey] = useState(key);
  const [changed, setChanged] = useState(false);
  if (!changed && key !== firstKey) setChanged(true);

  // chips: one per picked value ("show" is a view, not a filter)
  const chips = filterGroups.filter((group) => group.key !== "show").flatMap((group) => picked[group.key].map((value) => ({ key: group.key, value, label: valueLabel(group, value) })));

  const update = (change) => {
    const next = new URLSearchParams(params);
    change(next);
    next.delete("page");
    setParams(next, { state: { keepScroll: true } });
  };
  const toggle = (name, value) => update((next) => {
    const values = name === "show" ? [value].filter(Boolean) // one view at a time
      : picked[name].includes(value) ? picked[name].filter((other) => other !== value) : [...picked[name], value];
    next.delete(name);
    values.forEach((item) => next.append(name, item));
  });
  const removeChip = (chip) => {
    toggle(chip.key, chip.value);
    // focus stays in the list: on the next chip, else on the products
    requestAnimationFrame(() => (productsBox.current?.querySelector(".chip--list button") ?? productsBox.current)?.focus({ preventScroll: true }));
  };
  const clearAll = () => update((next) => filterGroups.forEach((group) => group.key !== "show" && next.delete(group.key)));

  const pageLink = (n) => {
    const next = new URLSearchParams(params);
    if (n === 1) next.delete("page");
    else next.set("page", n);
    return { to: { search: next.toString() }, state: { keepScroll: true } };
  };
  const toGridTop = () => { if (productsBox.current.getBoundingClientRect().top < 0) scrollToTarget(productsBox.current); };

  // HERO TITLE — one category, one occasion or a search shows its own name
  const only = (name) => picked[name].length === 1 && valueLabel(filterGroups.find((group) => group.key === name), picked[name][0]);
  const title = search ? `Search: ${search}` : params.get("category") === "occasions" ? "Occasions" : only("category") || only("occasion") || "Shop";
  const crumbs = title === "Shop" ? [["Home", "/"], ["Shop"]] : [["Home", "/"], ["Shop", paths.shop], [search ? "Search" : title]];

  return (
    <Page title={title} parallax={heroParallax}>
      <InnerHero title={title} text="Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." crumbs={crumbs} />

      <section className="shop--catalog" id="catalog">
        <div className="container">
          <div className="catalog--form">
            {/* FILTERS */}
            <aside className="shop--filters" aria-labelledby="filters-title">
              <p className="result--count" role="status">Showing {products.length ? start + 1 : 0}-{start + shown.length} Of {products.length} Options</p>
              <div className="filters--head">
                <h2 className="filters--title" id="filters-title">Filter by</h2>
                {/* mobile: opens the filters popup (native popover, top layer) */}
                <button type="button" className="filters--toggle" {...popover} aria-label="Open filters"><img src={img("shop/chevron.svg")} width="10" height="19" alt="" /></button>
              </div>
              {/* desktop: sidebar; mobile (≤991px): popup */}
              <div className="filters--panel" id="filters-panel" key={mobile} popover="auto" {...(mobile && { role: "dialog", "aria-label": "Filter by" })}>
                <div className="panel--head">
                  <p className="panel--title">Filter by</p>
                  <button type="button" className="panel--close" {...popover} popoverTargetAction="hide" aria-label="Close filters"><img src={img("shop/close.svg")} width="9" height="9" alt="" /></button>
                </div>
                {filterGroups.map((group) => <FilterGroup key={group.key} group={group} picked={picked[group.key]} onToggle={toggle} />)}
                <div className="panel--foot">
                  <button type="button" className="btn--solid small" {...popover} popoverTargetAction="hide">Show Results</button>
                </div>
              </div>
            </aside>

            {/* PRODUCTS */}
            <div className="shop--products" ref={productsBox} tabIndex={-1} style={{ outline: "none" }}>
              <div className="shop--toolbar">
                <div className="active--filters" role="group" aria-label="Active filters">
                  <button type="button" className="clear--all" hidden={!chips.length} onClick={clearAll}>Clear All</button>
                  <ul className="chip--list">
                    {chips.map((chip) => (
                      <li key={chip.key + chip.value}><button type="button" className="filter--chip" aria-label={`Remove filter ${chip.label}`} onClick={() => removeChip(chip)}><span>{chip.label}</span><img src={img("shop/close.svg")} width="9" height="9" alt="" /></button></li>
                    ))}
                  </ul>
                </div>
                <label className="sort--select">
                  <span>Sort By:</span>
                  <select value={orderby} onChange={(e) => update((next) => (e.target.value ? next.set("orderby", e.target.value) : next.delete("orderby")))}>
                    {Object.entries(sortOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
              </div>

              <h2 className="visually-hidden">Products</h2>
              {shown.length ? (
                <>
                  <ul className="product--grid">
                    {shown.map(({ slug }) => <li key={slug} data-reveal="up" className={changed ? "is-visible" : undefined}><ProductCard slug={slug} /></li>)}
                  </ul>
                  <Pagination page={page} last={last} link={pageLink} onClick={toGridTop} />
                </>
              ) : (
                <div className="shop--empty">
                  <p>No products match your selection.</p>
                  <Link to={paths.shop} state={{ keepScroll: true }} className="btn--solid small">View all products</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

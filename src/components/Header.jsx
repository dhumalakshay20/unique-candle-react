import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useStore } from "../context/store.js";
import { primaryNav, secondaryNav } from "../data/menus.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";
import { ScrollSmoother } from "../lib/motion.js";
import { useMediaQuery } from "../lib/useMediaQuery.js";
import HeaderSearch from "./HeaderSearch.jsx";
import MegaMenu from "./MegaMenu.jsx";

// pages without a dark hero: the header gets its light-page background
const lightPages = ["/product", paths.cart, paths.checkout, "/order-received", paths.account, paths.wishlist];

export default function Header() {
  const { pathname } = useLocation();
  const { cartCount, wishlist } = useStore();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const [scroll, setScroll] = useState({ scrolled: false, hidden: false });
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mega, setMega] = useState({ open: null, switching: false });
  const nav = useRef(null);
  const menuToggle = useRef(null);
  const searchToggle = useRef(null);
  const closeTimer = useRef(0);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  // crossing the desktop breakpoint closes both menus
  const [wasDesktop, setWasDesktop] = useState(desktop);
  if (wasDesktop !== desktop) {
    setWasDesktop(desktop);
    setMenuOpen(false);
    setMega({ open: null, switching: false });
  }

  // SCROLL: compact after 80px, hidden while scrolling down
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const next = { scrolled: y > 80, hidden: y > last && y > 200 };
      last = y;
      setScroll((now) => (now.scrolled === next.scrolled && now.hidden === next.hidden ? now : next));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // MOBILE MENU: scroll lock, Escape, focus kept inside, click outside closes.
  // With ScrollSmoother, pausing is the lock: the scrollbar stays, so the width can't change
  useEffect(() => {
    if (!menuOpen) return;
    const smoother = ScrollSmoother.get();
    smoother?.paused(true);
    document.body.classList.add("nav-open");
    if (!smoother) document.body.classList.add("no-scroll");
    nav.current.querySelector("a").focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuToggle.current.focus();
      }
      if (e.key !== "Tab") return;
      const first = nav.current.querySelector("a");
      const last = menuToggle.current;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onClick = (e) => {
      if (!nav.current.contains(e.target) && !menuToggle.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
      document.body.classList.remove("nav-open", "no-scroll");
      ScrollSmoother.get()?.paused(false);
    };
  }, [menuOpen]);

  // MEGA MENU (desktop: hover with close delay + chevron click / keyboard; mobile: chevron opens an accordion)
  // switching = moving straight from one menu to the other: the panels swap without a crossfade
  const openMega = (name) => {
    clearTimeout(closeTimer.current);
    setMega((now) => ({ open: name, switching: desktop && !!now.open && now.open !== name }));
  };
  const closeMega = () => {
    clearTimeout(closeTimer.current);
    setMega({ open: null, switching: false });
  };
  useEffect(() => {
    if (!mega.open || !desktop) return;
    const close = () => setMega({ open: null, switching: false });
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      close();
      nav.current.querySelector(`[aria-controls="mega-${mega.open}"]`).focus();
    };
    const onClick = (e) => { if (!e.target.closest(".has--mega")) close(); };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [mega.open, desktop]);

  // EQUAL PANEL HEIGHTS (desktop): every mega panel takes the tallest one's height
  useEffect(() => {
    const panels = [...nav.current.querySelectorAll(".mega--panel")];
    const reset = () => panels.forEach((panel) => { panel.style.minHeight = ""; });
    if (!desktop) return reset();
    let frame;
    const equalise = () => {
      reset();
      const tallest = Math.max(...panels.map((panel) => panel.offsetHeight));
      panels.forEach((panel) => { panel.style.minHeight = `${tallest}px`; });
    };
    const queue = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(equalise);
    };
    queue();
    document.fonts?.ready.then(queue);
    window.addEventListener("resize", queue);
    window.addEventListener("load", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", queue);
      window.removeEventListener("load", queue);
    };
  }, [desktop]);

  // a followed link closes whatever is open (the header stays mounted between pages)
  const onNavClick = (e) => {
    if (!e.target.closest("a")) return;
    setMenuOpen(false);
    closeMega();
  };

  const classes = [
    "site--header",
    lightPages.some((path) => pathname.startsWith(path)) && "on-light",
    scroll.scrolled && "scrolled",
    scroll.hidden && !menuOpen && !mega.open && "hide",
    desktop && mega.open && "mega-open",
    mega.switching && "mega-switch",
  ].filter(Boolean).join(" ");

  return (
    <header className={classes} onFocus={() => setScroll((now) => (now.hidden ? { ...now, hidden: false } : now))}>
      <div className="container">
        <div className="header--wrapper">
          <Link to="/" className="brand--logo" aria-label="Unique Candle home">
            <img src={img("header/logo.svg")} width="287" height="84" alt="Unique Candle" />
          </Link>

          <nav className="secondary--nav" aria-label="Secondary navigation">
            <ul className="secondary--list">
              {secondaryNav.map(({ label, to }) => <li key={label}><Link to={to} className="secondary--link">{label}</Link></li>)}
            </ul>
          </nav>

          <nav className="primary--nav" id="primary-nav" aria-label="Main navigation" ref={nav} onClick={onNavClick}>
            <ul className="nav--list">
              {primaryNav.map(({ label, to, page, mega: name }) => {
                const link = <Link to={to} className="nav--link" aria-current={page === pathname.replace(/\/$/, "") ? "page" : undefined}>{label}</Link>;
                if (!name) return <li key={label}>{link}</li>;
                const open = mega.open === name;
                return (
                  <li
                    key={label}
                    className={`has--mega${open ? " open" : ""}`}
                    onMouseEnter={() => desktop && openMega(name)}
                    onMouseLeave={() => { if (desktop) closeTimer.current = setTimeout(closeMega, 200); }}
                    onBlur={(e) => { if (desktop && open && !e.currentTarget.contains(e.relatedTarget)) closeMega(); }}
                  >
                    {link}
                    <button type="button" className="mega--toggle" aria-expanded={open} aria-controls={`mega-${name}`} aria-label={`${open ? "Hide" : "Show"} ${label} menu`} onClick={() => (open ? closeMega() : openMega(name))}><span aria-hidden="true"></span></button>
                    <MegaMenu name={name} />
                  </li>
                );
              })}
              {secondaryNav.map(({ label, to }) => <li className="nav--secondary" key={label}><Link to={to} className="nav--link">{label}</Link></li>)}
            </ul>
          </nav>

          <ul className="header--actions">
            <li><button type="button" className="search--toggle" aria-label="Search" aria-expanded={searchOpen} aria-controls="header-search" ref={searchToggle} onClick={() => setSearchOpen(!searchOpen)}><img src={img("header/search.svg")} width="25" height="20" alt="" /></button></li>
            <li><Link to={paths.account} aria-label="My account"><img src={img("header/user.svg")} width="25" height="20" alt="" /></Link></li>
            <li>
              <Link className="wishlist--count-link" to={paths.wishlist} aria-label={`Wishlist, ${wishlist.length} item${wishlist.length === 1 ? "" : "s"}`}>
                <img src={img("header/wishlist.svg")} width="25" height="20" alt="" />
                {wishlist.length > 0 && <span className="cart--count wishlist--count" aria-hidden="true">{wishlist.length}</span>}
              </Link>
            </li>
            <li>
              <Link to={paths.cart} className="cart--link" aria-label={`Cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}>
                <img src={img("header/cart.svg")} width="25" height="20" alt="" />
                {cartCount > 0 && <span className="cart--count" aria-hidden="true">{cartCount}</span>}
              </Link>
            </li>
            <li className="toggle--item">
              <button type="button" className="menu-toggle" aria-label={`${menuOpen ? "Close" : "Open"} navigation menu`} aria-expanded={menuOpen} aria-controls="primary-nav" ref={menuToggle} onClick={() => setMenuOpen(!menuOpen)}>
                <span className="menu-toggle__bar"></span>
                <span className="menu-toggle__bar"></span>
                <span className="menu-toggle__bar"></span>
              </button>
            </li>
          </ul>
        </div>
        <HeaderSearch open={searchOpen} onClose={closeSearch} toggleRef={searchToggle} />
      </div>
    </header>
  );
}

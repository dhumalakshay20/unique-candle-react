import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useStore } from "../context/store.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";

// ADDED-TO-BAG POPUP: closes by itself after 4 s; the countdown pauses while it is hovered or focused
export default function BagPopup() {
  const { bag, clearBag } = useStore();
  const [openId, setOpenId] = useState(null); // open one frame after it is shown, so the CSS transition plays
  const [paused, setPaused] = useState(false);
  const popup = useRef(null);
  const timeLeft = useRef(0);
  const open = !!bag && openId === bag.id;
  const close = () => setOpenId(null);

  useEffect(() => {
    if (!bag) return;
    const frame = requestAnimationFrame(() => {
      timeLeft.current = 4000;
      setPaused(false);
      setOpenId(bag.id);
    });
    return () => cancelAnimationFrame(frame);
  }, [bag]);

  // countdown
  useEffect(() => {
    if (!open || paused) return;
    const start = Date.now();
    const timer = setTimeout(close, timeLeft.current);
    return () => {
      clearTimeout(timer);
      timeLeft.current -= Date.now() - start;
    };
  }, [open, paused]);

  // Escape closes; once closed, the box is removed after its fade-out
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);
  useEffect(() => {
    if (!bag || open) return;
    const timer = setTimeout(clearBag, 300);
    return () => clearTimeout(timer);
  }, [bag, open, clearBag]);

  const resume = (e) => {
    const box = popup.current;
    if (!box.contains(e.type === "blur" ? e.relatedTarget : document.activeElement) && !(e.type === "blur" && box.matches(":hover"))) setPaused(false);
  };

  return (
    <div className={`uc-bag${open ? " is-open" : ""}${open && paused ? " is-paused" : ""}`} role="status" aria-live="polite" hidden={!bag} ref={popup} onMouseEnter={() => setPaused(true)} onMouseLeave={resume} onFocus={() => setPaused(true)} onBlur={resume}>
      {bag && (
        <div className="uc-bag__box">
          <button type="button" className="uc-bag__close" aria-label="Close" onClick={close}>&times;</button>
          <div className="uc-bag__item">
            <span className="uc-bag__img"><img src={img(bag.img)} width="64" height="64" alt="" /></span>
            <div>
              <p className="uc-bag__name">{bag.name}</p>
              <p className="uc-bag__text">{bag.meta ? `${bag.meta} is added to the bag` : "Added to the bag"}</p>
            </div>
          </div>
          <div className="uc-bag__actions">
            <button type="button" className="btn--solid uc-bag__ghost" onClick={close}>Continue shopping</button>
            <Link to={paths.cart} className="btn--solid uc-bag__cart" onClick={close}>View cart</Link>
          </div>
          <span className="uc-bag__timer" aria-hidden="true" key={bag.id}></span>
        </div>
      )}
    </div>
  );
}

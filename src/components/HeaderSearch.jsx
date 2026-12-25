import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { paths } from "../data/paths.js";

// opens under the header; the search icon (toggleRef) toggles it
export default function HeaderSearch({ open, onClose, toggleRef }) {
  const form = useRef(null);
  const input = useRef(null);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const term = params.get("s") ?? "";

  useEffect(() => {
    if (!open) return;
    input.current.focus();
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      onClose();
      toggleRef.current.focus();
    };
    const onClick = (e) => {
      if (!form.current.contains(e.target) && !toggleRef.current.contains(e.target)) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [open, onClose, toggleRef]);

  const submit = (e) => {
    e.preventDefault();
    const value = input.current.value.trim();
    navigate(value ? paths.search(value) : paths.shop);
    onClose();
  };

  return (
    <form role="search" className="header--search" id="header-search" hidden={!open} ref={form} onSubmit={submit}>
      <label className="visually-hidden" htmlFor="header-search-input">Search products</label>
      <input type="search" id="header-search-input" name="s" key={term} defaultValue={term} placeholder="Search candles…" ref={input} />
      <button type="submit" className="btn btn--primary"><span>Search</span></button>
    </form>
  );
}

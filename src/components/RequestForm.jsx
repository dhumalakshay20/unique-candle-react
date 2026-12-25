import { useRef, useState } from "react";
import { scrollToTarget } from "../lib/motion.js";

// REQUEST CARD (request pages, contact) — fields: { label, name, type, as, options, wide, ... }
export default function RequestForm({ id, title, text, fields, submitLabel }) {
  const [sent, setSent] = useState(false);
  const card = useRef(null);

  // TODO: send the fields to the server or an email service
  const submit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
    scrollToTarget(card.current);
  };

  return (
    <div className="request--card" data-reveal="up" ref={card}>
      <div className="title--wrapper">
        <h2 className="section--subtitle" id={`${id}-title`}>{title}</h2>
        <p className="section--text">{text}</p>
      </div>
      {sent && <p className="form--notice success" role="status">Thank you! We will get back to you shortly.</p>}
      <form className="request--form" aria-labelledby={`${id}-title`} onSubmit={submit}>
        <div className="form--grid">
          {fields.map(({ label, as: Field = "input", options, wide, ...rest }) => (
            <label className={`form--field${wide ? " wide" : ""}`} key={rest.name}>
              <span>{label}{rest.required && " *"}</span>
              {options ? <select className="select--field" {...rest}>{options.map((option) => <option key={option}>{option}</option>)}</select> : <Field {...rest} />}
            </label>
          ))}
        </div>
        <button type="submit" className="btn btn--primary"><span>{submitLabel}</span></button>
      </form>
    </div>
  );
}

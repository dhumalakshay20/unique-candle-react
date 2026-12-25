import { useState } from "react";
import { img } from "../lib/images.js";

export default function Newsletter() {
  const [joined, setJoined] = useState(false);

  // TODO: send the email address to the newsletter service
  const submit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setJoined(true);
  };

  return (
    <section className="newsletter--section" id="newsletter">
      <div className="section--bg" aria-hidden="true">
        <img src={img("newsletter/newsletter-bg.webp")} width="1920" height="673" alt="" loading="lazy" />
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="newsletter--card" data-reveal="up">
              <div className="newsletter--content">
                <h2 className="newsletter--title" id="newsletter-title">Subscribe To Our Newsletter</h2>
                <p>Subscribe to the Unique candle newsletter for information on collections, shows and other exclusive updates.</p>
              </div>
              <div className="newsletter--action">
                <form className="newsletter--form" aria-labelledby="newsletter-title" onSubmit={submit}>
                  <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
                  <input type="email" className="form-control" id="newsletter-email" name="email" placeholder="Enter email" autoComplete="email" required />
                  <button type="submit" className="btn btn--primary"><span>Join</span></button>
                </form>
                {joined && <p className="form--notice success" role="status">Thank you for subscribing!</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

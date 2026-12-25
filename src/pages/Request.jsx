import { Link } from "react-router";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Lines from "../components/Lines.jsx";
import Page from "../components/Page.jsx";
import RequestForm from "../components/RequestForm.jsx";
import { lorem, loremShort, requestPages } from "../data/content.js";
import { img } from "../lib/images.js";

const steps = ["Share Your Idea", "We Design It", "Handcrafted For You"];
const fields = [
  { label: "Name", type: "text", name: "name", autoComplete: "name", required: true },
  { label: "Email", type: "email", name: "email", autoComplete: "email", required: true },
  { label: "Phone", type: "tel", name: "phone", autoComplete: "tel" },
  { label: "Candle type", name: "type", options: ["Pillar Candle", "Container Candle", "Taper Candle", "Sculptural Candle", "Gift Set", "Other"] },
  { label: "Occasion", type: "text", name: "occasion" },
  { label: "Quantity", type: "number", name: "quantity", min: 1, defaultValue: 1 },
  { label: "Tell us more", as: "textarea", name: "message", rows: 4, wide: true },
];

// name: personalize | corporate | findYourScent (data/content.js)
export default function Request({ name }) {
  const page = requestPages[name];
  return (
    <Page title={page.title} parallax={heroParallax}>
      <InnerHero title={page.title} button={{ label: "Start Your Request", to: "#request" }} />

      {/* INTRO */}
      <section className="about--brand personalize--intro" id="intro">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="content--box" data-reveal="up">
                <span className="section--title">{page.title}</span>
                <h2 className="section--subtitle"><Lines text={page.heading} /></h2>
                <p>{lorem}</p>
                <Link to="#request" replace className="btn btn--primary"><span>Start Your Request</span></Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="personalize--image" data-reveal="right">
                <img src={img(page.img)} width={page.w} height={page.h} alt="" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="personalize--steps">
        <div className="container">
          <div className="title--wrapper" data-reveal="up">
            <h2 className="section--subtitle">How It Works</h2>
          </div>
          <ol className="steps--list">
            {steps.map((step, i) => (
              <li className="step--card" data-reveal="up" key={step}>
                <span className="step--number">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="step--title">{step}</h3>
                <p>{loremShort}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* REQUEST FORM */}
      <section className="request--section" id="request">
        <div className="container">
          <RequestForm id="request" title="Tell Us About Your Candle" text="Excepteur sint occaecat cupid atat non proident, sunt in culpa qui officiae" fields={fields} submitLabel="Send Request" />
        </div>
      </section>
    </Page>
  );
}

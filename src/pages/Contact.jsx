import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Lines from "../components/Lines.jsx";
import Page from "../components/Page.jsx";
import RequestForm from "../components/RequestForm.jsx";
import { contact } from "../data/menus.js";

const fields = [
  { label: "Name", type: "text", name: "name", autoComplete: "name", required: true },
  { label: "Email", type: "email", name: "email", autoComplete: "email", required: true },
  { label: "Phone", type: "tel", name: "phone", autoComplete: "tel" },
  { label: "Subject", type: "text", name: "subject" },
  { label: "Message", as: "textarea", name: "message", rows: 4, wide: true, required: true },
];
const details = (
  <>
    <Lines text={contact.address} /><br />
    <a href={`mailto:${contact.email}`}>{contact.email}</a><br />
    <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp: ${contact.phone} (opens in a new tab)`}>{contact.phone}</a>
  </>
);

export default function Contact() {
  return (
    <Page title="Contact Us" parallax={heroParallax}>
      <InnerHero title="Contact Us" />
      <section className="page--content" id="contact">
        <div className="container">
          <RequestForm id="contact" title="Get In Touch" text={details} fields={fields} submitLabel="Send Message" />
        </div>
      </section>
    </Page>
  );
}

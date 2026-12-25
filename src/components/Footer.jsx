import { Link } from "react-router";
import { contact, footerLinks, legalLinks, socials } from "../data/menus.js";
import { img } from "../lib/images.js";
import { Icon } from "./Icons.jsx";
import Lines from "./Lines.jsx";

export default function Footer() {
  return (
    <footer className="site--footer">
      <div className="container">
        <div className="footer--row">
          <div className="footer--brand">
            <Link to="/" className="footer--logo" aria-label="Unique Candle home">
              <img src={img("footer/logo-footer.svg")} width="592" height="174" alt="Unique Candle – more than a candle" loading="lazy" />
            </Link>
            <p className="footer--tagline">Hand-poured in Dubai. More than a candle, a moment of stillness.</p>
            <ul className="footer--contact">
              <li><Icon name="pin" /><address><Lines text={contact.address} /></address></li>
              <li><Icon name="mail" /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Icon name="whatsapp" /><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp: ${contact.phone} (opens in a new tab)`}>{contact.phone}</a></li>
            </ul>
          </div>

          <div className="footer--links">
            {Object.entries(footerLinks).map(([title, links]) => (
              <nav className="footer--nav" aria-label={title} key={title}>
                <p className="footer--title">{title}</p>
                <ul>
                  {links.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="footer--bottom">
        <div className="container">
          <div className="footer--bar">
            <ul className="footer--legal">
              <li className="copyright">&copy; {new Date().getFullYear()} Unique Candle</li>
              {legalLinks.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
              <li>Crafted by <a href="https://tequila.ae" target="_blank" rel="noopener noreferrer">Tequila</a></li>
            </ul>
            <ul className="social--list" aria-label="Social media">
              {socials.map(({ icon, label, url }) => (
                <li key={icon}>
                  <a href={url} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Unique Candle on ${label} (opens in a new tab)`}><Icon name={icon} /></a>
                </li>
              ))}
            </ul>
            <ul className="payment--list" aria-label="Payment methods">
              <li><img src={img("footer/payment-visa.webp")} width="81" height="21" alt="Visa" loading="lazy" /></li>
              <li><img src={img("footer/payment-mastercard.webp")} width="64" height="33" alt="Mastercard" loading="lazy" /></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

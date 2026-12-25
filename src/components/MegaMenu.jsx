import { useState } from "react";
import { Link } from "react-router";
import { megaMenus } from "../data/menus.js";
import { img } from "../lib/images.js";
import { Icon } from "./Icons.jsx";

function LinkList({ links, style }) {
  return (
    <ul className={`mega--list ${style}`}>
      {links.map((link) => (
        <li key={link.label}>
          {style === "features" ? (
            <Link to={link.to} className="mega--item">
              <span className="mega--item-icon"><Icon name={link.icon} /></span>
              <span className="mega--item-copy">
                <span className="mega--item-title">{link.label}</span>
                <span className="mega--item-text">{link.text}</span>
              </span>
            </Link>
          ) : (
            <Link to={link.to} className={`mega--link${style === "extras" ? " strong" : ""}`}>{link.label}{link.badge && <> <span className="mega--badge">{link.badge}</span></>}</Link>
          )}
        </li>
      ))}
    </ul>
  );
}

function ShopPanel({ columns, promos }) {
  return (
    <>
      <div className="mega--links">
        {columns.map(({ groups, extras }) => (
          <div className="mega--col" key={groups[0].heading}>
            {groups.map(({ heading, style, links }) => (
              <div className="mega--group" key={heading}>
                <p className="mega--heading">{heading}</p>
                <LinkList links={links} style={style} />
              </div>
            ))}
            {extras && <LinkList links={extras} style="extras" />}
          </div>
        ))}
      </div>
      <ul className="mega--promos">
        {promos.map((promo) => (
          <li key={promo.title}>
            <Link to={promo.to} className={`mega--promo${promo.contain ? "" : " photo"}`}>
              <span className={`img--box${promo.contain ? " contain" : ""}`}><img src={img(promo.img)} width={promo.w} height={promo.h} alt="" loading="lazy" /></span>
              <span className="mega--promo-body">
                <span className="mega--promo-copy">
                  <span className="mega--promo-title">{promo.title}</span>
                  <span className="mega--promo-text">{promo.text}</span>
                </span>
                <span className="mega--promo-arrow" aria-hidden="true"><Icon name="arrow" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

// hovering or focusing an occasion crossfades the image beside the links to that occasion's image
function OccasionsPanel({ heading, columns, images, extras }) {
  const [current, setCurrent] = useState(columns[0][0]);
  return (
    <>
      <div className="mega--links grouped">
        <p className="mega--heading">{heading}</p>
        {columns.map((links) => (
          <ul className="mega--list list" key={links[0].label}>
            {links.map((link) => (
              <li key={link.label}><Link to={link.to} className={`mega--link${link === current ? " is-active" : ""}`} onMouseEnter={() => setCurrent(link)} onFocus={() => setCurrent(link)}>{link.label}</Link></li>
            ))}
          </ul>
        ))}
        <LinkList links={extras} style="extras" />
      </div>
      {/* duplicates the links beside it, so it is hidden from keyboard and screen readers */}
      <Link to={current.to} className="mega--feature" tabIndex={-1} aria-hidden="true">
        {Object.entries(images).map(([name, [width, height]]) => (
          <img key={name} src={img(`occasions/occasion-${name}.webp`)} width={width} height={height} alt="" loading="lazy" className={name === current.img ? "active" : undefined} />
        ))}
      </Link>
    </>
  );
}

export default function MegaMenu({ name }) {
  const menu = megaMenus[name];
  return (
    <div className="mega--menu" id={`mega-${name}`}>
      <div className="container">
        <div className="mega--panel">{menu.promos ? <ShopPanel {...menu} /> : <OccasionsPanel {...menu} />}</div>
      </div>
    </div>
  );
}

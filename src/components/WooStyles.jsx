import { useLayoutEffect, useState } from "react";

// CART / CHECKOUT / ACCOUNT base CSS (WooCommerce's own files, in public/assets/css/vendors/woocommerce/).
// Only active while one of those pages is open, and placed before the site's CSS so that wins.
const links = {};
const loaded = new Set();

const enable = (name) => {
  let link = links[name];
  if (!link) {
    link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${import.meta.env.BASE_URL}assets/css/vendors/woocommerce/${name}.css`;
    links[name] = link;
  }
  link.media = "all";
  return link;
};

export default function WooStyles({ names, children }) {
  const [ready, setReady] = useState(() => names.every((name) => loaded.has(name)));

  useLayoutEffect(() => {
    let active = true;
    const added = names.map(enable);
    const missing = added.filter((link) => !link.isConnected);
    document.head.prepend(...missing);
    Promise.all(added.map((link, i) => loaded.has(names[i]) || new Promise((resolve) => {
      const done = () => { loaded.add(names[i]); resolve(); };
      link.addEventListener("load", done, { once: true });
      link.addEventListener("error", done, { once: true }); // still show the page
    }))).then(() => active && setReady(true));
    return () => {
      active = false;
      added.forEach((link) => { link.media = "not all"; });
    };
  }, [names]);

  return ready ? children : null;
}

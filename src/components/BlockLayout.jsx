import { useEffect, useRef, useState } from "react";

// CART / CHECKOUT LAYOUT — the size class follows the block's width (same steps as WooCommerce); the CSS follows the class
const sizes = [["is-large", 920], ["is-medium", 520], ["is-small", 400], ["is-mobile", 0]];

export default function BlockLayout({ block, children }) {
  const wrapper = useRef(null);
  const [size, setSize] = useState("is-large");
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width) setSize(sizes.find(([, min]) => width > min)[0]);
    });
    observer.observe(wrapper.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={`wp-block-woocommerce-${block}`} ref={wrapper}>
      <div className={`wc-block-components-sidebar-layout wc-block-${block} ${size}`}>{children}</div>
    </div>
  );
}

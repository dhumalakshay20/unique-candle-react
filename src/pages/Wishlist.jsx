import Breadcrumb from "../components/Breadcrumb.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Page from "../components/Page.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useStore } from "../context/store.js";
import { paths } from "../data/paths.js";

const actions = [{ label: "Browse the shop", to: paths.shop }, { label: "View cart", to: paths.cart, outline: true }];

export default function Wishlist() {
  const { wishlist } = useStore();
  return (
    <Page title="Wishlist">
      <section className="woo--page wishlist--page" id="wishlist">
        <div className="container">
          <div className="woo--head">
            <Breadcrumb items={[["Home", "/"], ["Wishlist"]]} className="large" />
            <h1 className="woo--title">Wishlist</h1>
          </div>
          {wishlist.length ? (
            <>
              <h2 className="visually-hidden">Saved products</h2>
              <ul className="product--grid wishlist--grid">
                {wishlist.map((slug) => <li key={slug}><ProductCard slug={slug} /></li>)}
              </ul>
            </>
          ) : <EmptyState icon="heart" title="Your wishlist is empty" text="Tap the heart on any candle to save it here, and come back to it whenever you are ready." actions={actions} />}
        </div>
      </section>
    </Page>
  );
}

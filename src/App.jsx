import { Fragment, Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router";
import BagPopup from "./components/BagPopup.jsx";
import Header from "./components/Header.jsx";
import { WhatsAppIcon } from "./components/Icons.jsx";
import { contact } from "./data/menus.js";
import { paths } from "./data/paths.js";

// each page is its own file, loaded when it is first opened
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Shop = lazy(() => import("./pages/Shop.jsx"));
const Product = lazy(() => import("./pages/Product.jsx"));
const Cart = lazy(() => import("./pages/Cart.jsx"));
const Checkout = lazy(() => import("./pages/Checkout.jsx"));
const OrderReceived = lazy(() => import("./pages/OrderReceived.jsx"));
const Account = lazy(() => import("./pages/Account.jsx"));
const Wishlist = lazy(() => import("./pages/Wishlist.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Request = lazy(() => import("./pages/Request.jsx"));
const Legal = lazy(() => import("./pages/Legal.jsx"));
const Default = lazy(() => import("./pages/Default.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById("main-content")?.focus(); }}>Skip to main content</a>
      <Header />
      <Suspense>
        {/* key: every URL starts a fresh page (query and #hash changes keep it) */}
        <Fragment key={pathname}>
          <Routes>
            <Route path={paths.home} element={<Home />} />
            <Route path={paths.about} element={<About />} />
            <Route path={paths.shop} element={<Shop />} />
            <Route path="/product/:slug" element={<Product />} />
            <Route path={paths.cart} element={<Cart />} />
            <Route path={paths.checkout} element={<Checkout />} />
            <Route path="/order-received" element={<OrderReceived />} />
            <Route path="/my-account/:view?" element={<Account />} />
            <Route path={paths.wishlist} element={<Wishlist />} />
            <Route path={paths.blog} element={<Blog />} />
            <Route path="/journal/:slug" element={<BlogPost />} />
            <Route path={paths.contact} element={<Contact />} />
            <Route path={paths.personalize} element={<Request name="personalize" />} />
            <Route path={paths.corporate} element={<Request name="corporate" />} />
            <Route path={paths.findYourScent} element={<Request name="findYourScent" />} />
            <Route path={paths.privacy} element={<Legal name="privacy" />} />
            <Route path={paths.cookies} element={<Legal name="cookies" />} />
            <Route path={paths.shipping} element={<Legal name="shipping" />} />
            <Route path={paths.returns} element={<Legal name="returns" />} />
            <Route path="/default" element={<Default />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Fragment>
      </Suspense>
      {/* outside #smooth-wrapper: ScrollSmoother transforms its content, which would break position: fixed */}
      <a href={contact.whatsapp} className="whatsapp--float" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp (opens in a new tab)"><WhatsAppIcon /></a>
      <BagPopup />
    </>
  );
}

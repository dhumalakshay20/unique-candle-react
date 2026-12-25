import { useNavigate } from "react-router";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Page from "../components/Page.jsx";
import { paths } from "../data/paths.js";

export default function NotFound() {
  const navigate = useNavigate();
  const search = (e) => {
    e.preventDefault();
    navigate(paths.search(new FormData(e.currentTarget).get("s").trim()));
  };
  return (
    <Page title="Page Not Found" parallax={heroParallax}>
      <InnerHero title="Page Not Found" text="The page you are looking for has melted away. Try the shop or search below." button={{ label: "Shop Our Collection", to: paths.shop }} />
      <section className="page--content">
        <div className="container">
          <div className="shop--empty">
            <form role="search" className="search-form" onSubmit={search}>
              <label><span className="visually-hidden">Search for:</span><input type="search" className="search-field" name="s" placeholder="Search …" /></label>
              <button type="submit" className="search-submit">Search</button>
            </form>
          </div>
        </div>
      </section>
    </Page>
  );
}

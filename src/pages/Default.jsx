import { Link } from "react-router";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Page from "../components/Page.jsx";
import { lorem } from "../data/content.js";
import { paths } from "../data/paths.js";

const list = <><li>Ut enim ad minim veniam</li><li>Duis aute irure dolor</li><li>Excepteur sint occaecat</li></>;

// DEFAULT PAGE — hero + free content; shows the style of every text element
export default function Default() {
  return (
    <Page title="Default Page" parallax={heroParallax}>
      <InnerHero title="Default Page" />
      <section className="page--content">
        <div className="container">
          <article className="entry--content">
            <p>{lorem} <Link to={paths.shop}>Shop our collection</Link>.</p>
            <h2>Heading Two</h2>
            <p>{lorem}</p>
            <ul>{list}</ul>
            <h3>Heading Three</h3>
            <ol>{list}</ol>
            <blockquote>Hand-poured in Dubai. More than a candle, a moment of stillness.</blockquote>
            <h4>Heading Four</h4>
            <table>
              <thead><tr><th scope="col">Size</th><th scope="col">Lorem</th></tr></thead>
              <tbody><tr><td>3&quot; × 4&quot;</td><td>Ipsum</td></tr><tr><td>4&quot;</td><td>Dolor</td></tr></tbody>
            </table>
          </article>
        </div>
      </section>
    </Page>
  );
}

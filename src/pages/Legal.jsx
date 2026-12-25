import { Fragment } from "react";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Page from "../components/Page.jsx";
import { formatDate, legalPages, lorem } from "../data/content.js";

const list = ["Ut enim ad minim veniam, quis nostrud exercitation.", "Duis aute irure dolor in reprehenderit in voluptate.", "Excepteur sint occaecat cupidatat non proident."];

// name: privacy | cookies | shipping | returns (data/content.js)
export default function Legal({ name }) {
  const { title, updated, sections } = legalPages[name];
  return (
    <Page title={title} parallax={heroParallax}>
      <InnerHero title={title} />
      <section className="page--content legal--content">
        <div className="container">
          <article className="entry--content">
            {sections.map((heading) => (
              <Fragment key={heading}>
                <h2>{heading}</h2>
                <p>{lorem}</p>
                <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>
              </Fragment>
            ))}
            <p className="legal--updated">Last updated: {formatDate(updated)}</p>
          </article>
        </div>
      </section>
    </Page>
  );
}

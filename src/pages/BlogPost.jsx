import { Link, useParams } from "react-router";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Page from "../components/Page.jsx";
import { formatDate, lorem, posts } from "../data/content.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";
import NotFound from "./NotFound.jsx";

const NavLink = ({ post, rel, className, label }) => post && (
  <div className={className}><Link to={paths.post(post.slug)} rel={rel}><span className="nav-subtitle">{label}</span> <span className="nav-title">{post.title}</span></Link></div>
);

export default function BlogPost() {
  const { slug } = useParams();
  const index = posts.findIndex((post) => post.slug === slug); // newest first
  if (index < 0) return <NotFound />;
  const { title, date } = posts[index];

  return (
    <Page title={title} parallax={heroParallax}>
      <InnerHero title={title} text={formatDate(date)} crumbs={[["Home", "/"], ["Journal", paths.blog], [title]]} />
      <section className="page--content">
        <div className="container">
          <article className="entry--content">
            <p>{lorem}</p>
            <h2>Ut Enim Ad Minim Veniam</h2>
            <p>{lorem}</p>
            <img src={img("find-your-candle/find-your-scent.webp")} width="960" height="730" alt="" loading="lazy" />
            <h3>Duis Aute Irure Dolor</h3>
            <p>{lorem}</p>
            <blockquote>Hand-poured in Dubai. More than a candle, a moment of stillness.</blockquote>
            <p>{lorem}</p>
          </article>
          <nav className="navigation post-navigation" aria-label="Posts">
            <div className="nav-links">
              <NavLink post={posts[index + 1]} rel="prev" className="nav-previous" label="Previous" />
              <NavLink post={posts[index - 1]} rel="next" className="nav-next" label="Next" />
            </div>
          </nav>
        </div>
      </section>
    </Page>
  );
}

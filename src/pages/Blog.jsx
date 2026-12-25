import { Link, useSearchParams } from "react-router";
import InnerHero, { heroParallax } from "../components/InnerHero.jsx";
import Page from "../components/Page.jsx";
import { formatDate, posts } from "../data/content.js";
import { paths } from "../data/paths.js";
import { img } from "../lib/images.js";

const PER_PAGE = 6; // the page numbers show up once there are more posts than this

export default function Blog() {
  const [params] = useSearchParams();
  const last = Math.ceil(posts.length / PER_PAGE);
  const page = Math.min(Math.max(Number.parseInt(params.get("page"), 10) || 1, 1), last);

  return (
    <Page key={page} title="Journal" parallax={heroParallax}>
      <InnerHero title="Journal" />
      <section className="blog--section" id="blog">
        <div className="container">
          <div className="blog--layout">
            <div className="blog--main">
              <div className="post--grid">
                {posts.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((post) => (
                  <article className="post--card" data-reveal="up" key={post.slug}>
                    <Link to={paths.post(post.slug)} className="img--box" tabIndex={-1} aria-hidden="true"><img src={img(post.img)} width={post.w} height={post.h} alt="" loading="lazy" /></Link>
                    <div className="post--body">
                      <p className="post--meta">{formatDate(post.date)}</p>
                      <h2 className="card--title"><Link to={paths.post(post.slug)}>{post.title}</Link></h2>
                      <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam…</p>
                      <Link to={paths.post(post.slug)} className="btn--buy">Read more<span className="visually-hidden"> {post.title}</span></Link>
                    </div>
                  </article>
                ))}
              </div>
              {last > 1 && (
                <nav className="navigation pagination" aria-label="Posts pagination">
                  <div className="nav-links">
                    {Array.from({ length: last }, (_, i) => i + 1).map((n) => (n === page
                      ? <span aria-current="page" className="page-numbers current" key={n}>{n}</span>
                      : <Link className="page-numbers" to={`?page=${n}`} key={n}>{n}</Link>))}
                  </div>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

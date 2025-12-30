import blogPosts from "../../data/blog";
import "./BlogPreview.css";

export default function BlogPreview() {
  return (
    <section className="blog">
      <div className="container">
        <div className="blog__head">
          <h2>Čti blog, ať žiješ fér</h2>
          <p>Tipy ze světa práce, firem a férovosti</p>
        </div>

        <div className="blog__grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-card__media" />

              <div className="blog-card__body">
                <div className="blog-card__date">{post.date}</div>

                <h3 className="blog-card__title">{post.title}</h3>
                <p className="blog-card__text">{post.excerpt}</p>

                <button type="button" className="blog-card__btn">
                  Číst více
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="blog__footer">
          <button type="button" className="blog__more">
            Všechny články
          </button>
        </div>
      </div>
    </section>
  );
}

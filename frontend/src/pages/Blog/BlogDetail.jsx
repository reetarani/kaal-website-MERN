
import { Link, useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { blogArticles } from "../../data/blogData";
import "./BlogDetail.css";

function BlogDetail() {
    const { slug } = useParams();

    const article = blogArticles.find(
        (item) => item.slug === slug
    );

    if (!article) {
        return (
            <>
                <Header />

                <main className="kaal-blog-detail">
                    <section className="blog-detail-not-found">
                        <p className="blog-detail-eyebrow">KAAL JOURNAL</p>
                        <h1>Story not found.</h1>
                        <p>
                            This story may have moved or is not available.
                        </p>
                        <Link to="/blog" className="blog-detail-back">
                            ← Back to the Journal
                        </Link>
                    </section>
                </main>

                <Footer />
            </>
        );
    }

    const relatedArticles = blogArticles
        .filter(
            (item) =>
                item.id !== article.id &&
                item.categoryKey === article.categoryKey
        )
        .slice(0, 3);

    const otherArticles = blogArticles
        .filter((item) => item.id !== article.id)
        .slice(0, 3);

    const related = relatedArticles.length
        ? relatedArticles
        : otherArticles;

    return (
        <>
            <Header />

            <main className="kaal-blog-detail">
                {/* ARTICLE HEADER */}
                <section className="blog-detail-hero">
                    <div className="blog-detail-container">
                        <Link to="/blog" className="blog-detail-back">
                            ← Back to the Journal
                        </Link>

                        <div className="blog-detail-meta">
                            <span className="blog-detail-category">
                                {article.category}
                            </span>
                            <span>{article.readTime}</span>
                        </div>

                        <h1>{article.title}</h1>

                        <p className="blog-detail-description">
                            {article.description}
                        </p>

                        <div className="blog-detail-cover">
                            <img src={article.image} alt={article.title} />
                        </div>
                    </div>
                </section>

                {/* ARTICLE CONTENT */}
                <section className="blog-detail-body-section">
                    <div className="blog-detail-container blog-detail-body-layout">
                        <article className="blog-detail-content">
                            {article.content.map((section, index) => (
                                <section
                                    className="blog-detail-content-section"
                                    key={section.heading}
                                >
                                    <h2>{section.heading}</h2>

                                    {section.paragraphs.map(
                                        (paragraph, paragraphIndex) => (
                                            <p key={paragraphIndex}>
                                                {paragraph}
                                            </p>
                                        )
                                    )}
                                </section>
                            ))}

                            <div className="blog-detail-bottom-link">
                                <Link to="/blog">
                                    ← Explore more stories
                                </Link>
                            </div>
                        </article>

                        <aside className="blog-detail-sidebar">
                            <div className="blog-detail-sidebar-card">
                                <p className="blog-detail-eyebrow">
                                    KEEP EXPLORING
                                </p>

                                <h3>
                                    Curious about sound, light and visual
                                    production?
                                </h3>

                                <p>
                                    Explore the Journal for more practical
                                    guides and industry perspectives.
                                </p>

                                <Link to="/blog">
                                    Browse all stories ↗
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>

                {/* RELATED ARTICLES */}
                <section className="blog-detail-related">
                    <div className="blog-detail-container">
                        <p className="blog-detail-eyebrow">
                            KEEP READING
                        </p>

                        <h2>More from the Journal.</h2>

                        <div className="blog-detail-related-grid">
                            {related.map((item) => (
                                <article
                                    className="blog-detail-related-card"
                                    key={item.id}
                                >
                                    <Link to={`/blog/${item.slug}`}>
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            loading="lazy"
                                        />
                                    </Link>

                                    <div className="blog-detail-related-content">
                                        <span>{item.category}</span>

                                        <h3>
                                            <Link to={`/blog/${item.slug}`}>
                                                {item.title}
                                            </Link>
                                        </h3>

                                        <Link
                                            className="blog-detail-related-link"
                                            to={`/blog/${item.slug}`}
                                        >
                                            Read story ↗
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <Link to="/blog" className="blog-detail-all-link">
                            View all stories →
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default BlogDetail;

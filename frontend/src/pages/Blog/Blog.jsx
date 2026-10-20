
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import BlogCTA from "../../components/Blog/BlogCTA";
import { blogArticles, blogCategories } from "../../data/blogData";
import "./Blog.css";

function Blog() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    const featuredArticle = blogArticles.find(
        (article) => article.featured
    ) || blogArticles[0];

    const trendingArticles = blogArticles
        .filter((article) => article.id !== featuredArticle?.id)
        .slice(0, 3);

    const filteredArticles = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return blogArticles.filter((article) => {
            const categoryMatches =
                activeCategory === "all" ||
                article.categoryKey === activeCategory;

            const searchMatches =
                !query ||
                `${article.title} ${article.category} ${article.description}`
                    .toLowerCase()
                    .includes(query);

            return categoryMatches && searchMatches;
        });
    }, [activeCategory, searchTerm]);

    return (
        <>
            <Header />

            <main className="kaal-blog-page">
                {/* FEATURED JOURNAL */}
                <section className="journal-featured-section">
                    <div className="journal-container">
                        <header className="journal-header">
                            <div>
                                <p className="journal-eyebrow">
                                    IDEAS &amp; INSIGHTS · SOUND, LIGHT &amp; AV
                                </p>

                                <h1 className="journal-logo">
                                    KAAL <span>Journal.</span>
                                </h1>
                            </div>

                            <p className="journal-header-description">
                                Go behind the craft.
                                <br />
                                Explore practical guides, industry perspectives,
                                <br className="journal-desktop-break" />
                                and stories from the KAAL community.
                            </p>
                        </header>

                        {featuredArticle && (
                            <div className="journal-featured-grid">
                                <article className="journal-featured-article">
                                    <Link
                                        to={`/blog/${featuredArticle.slug}`}
                                        className="journal-featured-image-link"
                                    >
                                        <img
                                            src={featuredArticle.image}
                                            alt={featuredArticle.title}
                                            className="journal-featured-image"
                                        />

                                        <span className="journal-featured-badge">
                                            FEATURED READ
                                        </span>
                                    </Link>

                                    <div className="journal-featured-meta">
                                        <span className="journal-category-tag">
                                            {featuredArticle.category.toUpperCase()}
                                        </span>
                                        <span>{featuredArticle.tag}</span>
                                    </div>

                                    <h2 className="journal-featured-title">
                                        <Link to={`/blog/${featuredArticle.slug}`}>
                                            {featuredArticle.title}
                                            <span className="journal-title-arrow">
                                                ↗
                                            </span>
                                        </Link>
                                    </h2>

                                    <p className="journal-featured-description">
                                        {featuredArticle.description}
                                    </p>

                                    <Link
                                        to={`/blog/${featuredArticle.slug}`}
                                        className="journal-text-link"
                                    >
                                        Read the article <span>→</span>
                                    </Link>
                                </article>

                                <aside className="journal-trending">
                                    <div className="journal-trending-heading">
                                        <span>ON THE READING LIST</span>
                                        <span aria-hidden="true">⌁</span>
                                    </div>

                                    <div className="journal-trending-list">
                                        {trendingArticles.map((article) => (
                                            <article
                                                className="journal-trending-item"
                                                key={article.id}
                                            >
                                                <Link
                                                    to={`/blog/${article.slug}`}
                                                    className="journal-trending-image-link"
                                                >
                                                    <img
                                                        src={article.image}
                                                        alt={article.title}
                                                        className="journal-trending-image"
                                                    />
                                                </Link>

                                                <div className="journal-trending-content">
                                                    <span className="journal-trending-category">
                                                        {article.category.toUpperCase()}
                                                    </span>

                                                    <h3>
                                                        <Link to={`/blog/${article.slug}`}>
                                                            {article.title}
                                                        </Link>
                                                    </h3>

                                                    <p>{article.tag}</p>
                                                </div>
                                            </article>
                                        ))}
                                    </div>

                                    <a
                                        href="#journal-stories"
                                        className="journal-text-link journal-browse-link"
                                    >
                                        Browse all stories <span>↓</span>
                                    </a>
                                </aside>
                            </div>
                        )}
                    </div>
                </section>

                {/* EXPLORE JOURNAL */}
                <section
                    className="journal-explore-section"
                    id="journal-stories"
                >
                    <div className="journal-container">
                        <div className="journal-explore-header">
                            <div className="journal-explore-heading">
                                <p className="journal-eyebrow">
                                    EXPLORE THE JOURNAL
                                </p>
                                <h2>Find your next perspective.</h2>
                            </div>

                            <div className="journal-search">
                                <span aria-hidden="true">
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    >
                                        <circle cx="11" cy="11" r="7" />
                                        <path d="m16 16 4 4" />
                                    </svg>
                                </span>

                                <input
                                    type="search"
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                    placeholder="Search stories..."
                                    aria-label="Search stories"
                                />
                            </div>
                        </div>

                        <div
                            className="journal-filter-list"
                            aria-label="Filter stories by category"
                        >
                            {blogCategories.map((category) => (
                                <button
                                    type="button"
                                    key={category.value}
                                    className={`journal-filter-button ${
                                        activeCategory === category.value
                                            ? "active"
                                            : ""
                                    }`}
                                    aria-pressed={
                                        activeCategory === category.value
                                    }
                                    onClick={() =>
                                        setActiveCategory(category.value)
                                    }
                                >
                                    {category.label}
                                </button>
                            ))}
                        </div>

                        <p className="journal-results-count" aria-live="polite">
                            {filteredArticles.length}{" "}
                            {filteredArticles.length === 1 ? "story" : "stories"}{" "}
                            to explore
                        </p>

                        {filteredArticles.length > 0 ? (
                            <div className="journal-card-grid">
                                {filteredArticles.map((article) => (
                                    <article
                                        className="journal-card"
                                        key={article.id}
                                    >
                                        <Link
                                            to={`/blog/${article.slug}`}
                                            className="journal-card-image-link"
                                        >
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                className="journal-card-image"
                                                loading="lazy"
                                            />
                                        </Link>

                                        <div className="journal-card-content">
                                            <span className="journal-card-category">
                                                {article.category.toUpperCase()}
                                            </span>

                                            <h3 className="journal-card-title">
                                                <Link to={`/blog/${article.slug}`}>
                                                    {article.title}
                                                </Link>
                                            </h3>

                                            <p className="journal-card-description">
                                                {article.description}
                                            </p>

                                            <Link
                                                to={`/blog/${article.slug}`}
                                                className="journal-card-read-link"
                                            >
                                                <span>Read story</span>
                                                <span className="journal-card-read-arrow">
                                                    ↗
                                                </span>
                                            </Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="journal-empty-state">
                                <h3>No stories found</h3>
                                <p>
                                    Try another search or select a different
                                    category.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setActiveCategory("all");
                                    }}
                                >
                                    Clear filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>
                <BlogCTA />
            </main>

            <Footer />
        </>
    );
}

export default Blog;

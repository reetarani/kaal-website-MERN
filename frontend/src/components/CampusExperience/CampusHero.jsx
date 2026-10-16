import "./CampusExperience.css";

function CampusHero() {
    return (
        <aside className="campus-hero">
            <a href="/" className="campus-back-link">
                <span aria-hidden="true">←</span>
                KAAL - BENGALURU
            </a>

            <div className="campus-hero-copy">
                <span className="campus-hero-eyebrow">
                    COME CURIOUS. LEAVE INSPIRED.
                </span>

                <h1>
                    Your future.
                    <br />
                    A little closer.
                </h1>

                <p>
                    Step inside the world of Sound, Light &amp; AV.
                    Find the experience that speaks to you.
                </p>
            </div>

            <div className="campus-hero-footer">
                <span>Explore the spaces</span>
                <span>Discover the craft</span>
                <span>Meet your future</span>
            </div>
        </aside>
    );
}

export default CampusHero;

import "./FacultyHero.css";

function FacultyHero() {
    const scrollToFaculty = () => {
        document.getElementById("faculty-members")?.scrollIntoView({
            behavior: "smooth",
        });
    };

    const features = [
        {
            title: "LIVE EXPERIENCE",
            description: "Built on real shows",
        },
        {
            title: "HANDS-ON TRAINING",
            description: "Learn by doing",
        },
        {
            title: "INDUSTRY INSIGHT",
            description: "Skills that matter",
        },
    ];

    const links = [
        { label: "Engineers", href: "#faculty-members" },
        { label: "Designers", href: "#faculty-members" },
        { label: "Industry leaders", href: "#faculty-members" },
    ];

    return (
        <section className="faculty-hero">
            <div className="faculty-hero-container">
                <div className="faculty-hero-eyebrow">
                    <span className="faculty-hero-eyebrow-line" />
                    <span>THE PEOPLE BEHIND YOUR POTENTIAL</span>
                </div>

                <div className="faculty-hero-grid">
                    {/* Left content */}
                    <div className="faculty-hero-content">
                        <h1 className="faculty-hero-title">
                            KAAL
                            <br />
                            Faculty<span className="faculty-title-dot">.</span>
                        </h1>

                        <p className="faculty-hero-description">
                            Learn sound and lighting from professionals who
                            bring their live-show experience into your training.
                        </p>

                        <button
                            type="button"
                            className="faculty-hero-cta"
                            onClick={scrollToFaculty}
                        >
                            <span>Meet your faculty</span>
                            <span className="faculty-hero-cta-arrow">
                                ↓
                            </span>
                        </button>
                    </div>

                    {/* Right information card */}
                    <div className="faculty-hero-card">
                        <p className="faculty-hero-card-label">
                            INDUSTRY-LED LEARNING
                        </p>

                        <h2>
                            Guided by those who know
                            <br className="faculty-hero-desktop-break" />
                            the industry.
                        </h2>

                        <div className="faculty-hero-features">
                            {features.map((feature) => (
                                <div
                                    className="faculty-hero-feature"
                                    key={feature.title}
                                >
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom navigation strip */}
                <div className="faculty-hero-bottom">
                    <p>LEARN FROM THE PEOPLE DOING IT.</p>

                    <nav
                        className="faculty-hero-bottom-links"
                        aria-label="Faculty categories"
                    >
                        {links.map((link) => (
                            <a key={link.label} href={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </section>
    );
}

export default FacultyHero;


import "./AlumniAccess.css";

const alumniAccessItems = [
    {
        id: 1,
        category: "SKILL DEVELOPMENT",
        title: "Masterclasses & workshops",
        description:
            "Upcoming sessions with industry specialists and technology brands, focused on practical skills and evolving production workflows.",
        benefits: ["Practical knowledge", "New technology"],
        image: "/images/alumni/masterclass.png",
        imageAlt: "Students learning professional production equipment",
        layout: "featured",
        icon: "sliders",
    },
    {
        id: 2,
        category: "INDUSTRY INSIGHTS",
        title: "Guest lectures from touring engineers",
        description:
            "Planned conversations with professionals from concerts, festivals, and touring productions.",
        benefits: ["Industry perspectives", "Touring experience"],
        image: "/images/alumni/guest-lecture.png",
        imageAlt: "Guest lecture in a classroom",
        layout: "standard",
        icon: "users",
    },
    {
        id: 3,
        category: "CREATIVE SPACES",
        title: "Campus",
        description:
            "Return to the spaces where ideas become practice—from collaborative studios to focused listening and making rooms.",
        benefits: ["Shared spaces", "Creative community", "Alumni sessions"],
        image: "/images/alumni/campus.png",
        imageAlt: "Creative production space on campus",
        layout: "standard",
        icon: "settings",
    },
    {
        id: 4,
        category: "PRO GEAR ACCESS",
        title: "Equipment access",
        description:
            "Stay connected to professional tools with alumni sessions for testing, refreshing skills, and exploring new workflows.",
        benefits: [],
        image: "/images/alumni/equipment-access.png",
        imageAlt: "Students working with professional stage lighting equipment",
        layout: "wide",
        icon: "sliders",
    },
];

function BenefitIcon({ type = "users" }) {
    if (type === "sliders") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
                <path d="M8 3v6M15 9v6M10 15v6" />
            </svg>
        );
    }

    if (type === "settings") {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="3" />
                <path d="m19.4 15 .1.1 1.1.9-1.5 2.6-1.4-.6a8 8 0 0 1-1.7 1l-.2 1.5h-3l-.3-1.5a8 8 0 0 1-1.7-1l-1.4.6-1.5-2.6 1.2-.9a7 7 0 0 1 0-2l-1.2-.9 1.5-2.6 1.4.6a8 8 0 0 1 1.7-1l.3-1.5h3l.2 1.5a8 8 0 0 1 1.7 1l1.4-.6 1.5 2.6-1.1.9a7 7 0 0 1 0 2Z" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
            <circle cx="9.5" cy="7" r="4" />
            <path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
        </svg>
    );
}

function AlumniAccessCard({ item }) {
    return (
        <article className={`alumni-access-card alumni-access-${item.layout}`}>
            <div className="alumni-access-image-wrap">
                <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="alumni-access-image"
                    loading="lazy"
                />
            </div>

            <div className="alumni-access-card-content">
                <span className="alumni-access-category">
                    <BenefitIcon type={item.icon} />
                    {item.category}
                </span>

                <h3>{item.title}</h3>

                <p className="alumni-access-description">
                    {item.description}
                </p>

                {item.benefits.length > 0 && (
                    <div className="alumni-access-benefits">
                        {item.benefits.map((benefit, index) => (
                            <span
                                className="alumni-access-benefit"
                                key={benefit}
                            >
                                {index === 0 && (
                                    <BenefitIcon type={item.icon} />
                                )}
                                {benefit}
                                {index === 0 && item.benefits.length > 1
                                    ? " ·"
                                    : ""}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </article>
    );
}

function AlumniAccess() {
    return (
        <section className="alumni-access-section">
            <div className="alumni-access-container">
                {/* SECTION HEADER */}
                <div className="alumni-access-header">
                    <div>
                        <p className="alumni-access-eyebrow">
                            ALUMNI ACCESS
                        </p>

                        <h2>
                            Keep your curiosity.
                            <br />
                            Keep growing.
                        </h2>
                    </div>

                    <p className="alumni-access-intro">
                        More ways to learn from the people and
                        <br className="alumni-access-desktop-break" />
                        technology behind live production.
                    </p>
                </div>

                {/* FEATURED ROW */}
                <div className="alumni-access-featured">
                    <AlumniAccessCard item={alumniAccessItems[0]} />

                    <div className="alumni-access-focus">
                        <img
                            src="/images/alumni/alumni-group.png"
                            alt="KAAL alumni community together"
                            loading="lazy"
                        />

                        <div className="alumni-access-focus-content">
                            <span>ALUMNI FOCUS</span>
                            <p>
                                Hands-on sessions, technology deep-dives,
                                and collaborative learning moments designed
                                for alumni who want to keep growing.
                            </p>
                        </div>
                    </div>
                </div>

                {/* SECOND ROW */}
                <div className="alumni-access-grid">
                    <AlumniAccessCard item={alumniAccessItems[1]} />
                    <AlumniAccessCard item={alumniAccessItems[2]} />
                </div>

                {/* EQUIPMENT ACCESS */}
                <AlumniAccessCard item={alumniAccessItems[3]} />
            </div>
        </section>
    );
}

export default AlumniAccess;

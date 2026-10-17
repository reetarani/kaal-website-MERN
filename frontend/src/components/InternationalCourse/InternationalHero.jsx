
import "./InternationalHero.css";

const courseInfo = [
    {
        label: "STUDY LOCATION",
        title: "Offline in Bengaluru",
    },
    {
        label: "ACADEMIC ELIGIBILITY",
        title: "Grade 12",
        description:
            "or equivalent, Basics of English, Maths & Science",
    },
    {
        label: "YOUR LEARNING EXPERIENCE",
        title: "Practical. In person.",
    },
];

const courseLinks = [
    { label: "Course & fees", href: "#course-fees" },
    { label: "Entry requirements", href: "#entry-requirements" },
    { label: "How to apply", href: "#international-enquiry" },
    { label: "Life at KAAL", href: "#life-at-kaal" },
    { label: "FAQs", href: "#faqs" },
];

function InternationalHero() {
    return (
        <section className="international-hero">
            {/* Hero banner */}
            <div className="international-hero-banner">
                <div className="international-hero-content">
                    <p className="international-hero-eyebrow">
                        STUDY AT KAAL AS AN INTERNATIONAL STUDENT
                    </p>

                    <h1>
                        Build Your Career in
                        <br />
                        the Live Entertainment
                        <br />
                        Industry - From India
                        <br />
                        to the World
                    </h1>

                    <div className="international-hero-actions">
                        <a
                            href="#international-enquiry"
                            className="international-hero-primary"
                        >
                            Talk to international admissions
                            <span aria-hidden="true">↗</span>
                        </a>

                        <a
                            href="#course-fees"
                            className="international-hero-secondary"
                        >
                            Explore your course
                            <span aria-hidden="true">↓</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Information cards and navigation */}
            <div className="international-hero-details">
                <div className="international-hero-info-cards">
                    {courseInfo.map((item) => (
                        <article
                            className="international-hero-info-card"
                            key={item.label}
                        >
                            <p className="international-hero-info-label">
                                {item.label}
                            </p>

                            <h2>{item.title}</h2>

                            {item.description && (
                                <p className="international-hero-info-description">
                                    {item.description}
                                </p>
                            )}
                        </article>
                    ))}
                </div>

                <nav
                    className="international-hero-nav"
                    aria-label="International course navigation"
                >
                    {courseLinks.map((link) => (
                        <a href={link.href} key={link.label}>
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </section>
    );
}

export default InternationalHero;

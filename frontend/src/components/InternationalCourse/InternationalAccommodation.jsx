
import "./InternationalAccommodation.css";

const accommodationOptions = [
    {
        icon: "home",
        title: "Find your stay.",
        description:
            "Student accommodation and PG options, selected for comfort, safety, and easy campus access.",
    },
    {
        icon: "community",
        title: "Stay connected.",
        description:
            "Areas located conveniently around the KAAL campus, with everyday essentials close by.",
    },
    {
        icon: "location",
        title: "Get around.",
        description:
            "Local transportation and connectivity for a smoother commute across Bengaluru.",
    },
];

function AccommodationIcon({ type }) {
    if (type === "home") {
        return (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3.5 10.5 12 3.5l8.5 7" />
                <path d="M5.5 9v11h13V9" />
                <path d="M9 20v-7h6v7" />
            </svg>
        );
    }

    if (type === "community") {
        return (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="5" r="2.5" />
                <circle cx="5" cy="17" r="2.5" />
                <circle cx="19" cy="17" r="2.5" />
                <path d="M7 6.5a7 7 0 0 0-3 7" />
                <path d="M17 6.5a7 7 0 0 1 3 7" />
                <path d="M8 19.5a7 7 0 0 0 8 0" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Z" />
            <circle cx="12" cy="9" r="2.5" />
            <path d="M16 18h4a2 2 0 0 1 0 4h-3" />
        </svg>
    );
}

function InternationalAccommodation() {
    return (
        <section
            className="international-accommodation"
            id="accommodation"
        >
            <div className="international-accommodation-container">
                {/* Section heading */}
                <header className="international-accommodation-header">
                    <div className="international-accommodation-heading">
                        <p className="international-accommodation-eyebrow">
                            <span aria-hidden="true" />
                            FEEL READY FOR BENGALURU
                        </p>

                        <h2>Your new city, made easier.</h2>
                    </div>

                    <p className="international-accommodation-intro">
                        Moving to a new country is about more than choosing
                        a course. Finding a comfortable place to stay is an
                        important part of your student experience.
                    </p>
                </header>

                <p className="international-accommodation-summary">
                    KAAL can provide accommodation guidance to help
                    international students explore suitable options around
                    Bengaluru.
                </p>

                {/* Accommodation cards */}
                <div className="international-accommodation-grid">
                    {accommodationOptions.map((option) => (
                        <article
                            className="international-accommodation-card"
                            key={option.title}
                        >
                            <div className="international-accommodation-icon">
                                <AccommodationIcon type={option.icon} />
                            </div>

                            <h3>{option.title}</h3>

                            <p>{option.description}</p>
                        </article>
                    ))}
                </div>

                {/* Important information */}
                <aside className="international-accommodation-note">
                    <span aria-hidden="true" />

                    <p>
                        While accommodation is arranged independently by
                        the student, our team can help you understand your
                        options and make an informed choice before you
                        arrive.
                    </p>
                </aside>
            </div>
        </section>
    );
}

export default InternationalAccommodation;

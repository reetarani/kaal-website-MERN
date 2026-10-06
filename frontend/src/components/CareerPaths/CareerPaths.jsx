import "./CareerPaths.css";

const careerPaths = [
    {
        title: "Systems Engineer",
        demand: "High Demand",
        color: "purple",
        bars: 4,
        icon: "/images/systems-engineer.svg",
    },
    {
        title: "FOH / Monitor Engineer",
        demand: "Very High Demand",
        color: "pink",
        bars: 5,
        icon: "/images/foh-monitor.svg",
    },
    {
        title: "Console Operator",
        demand: "High Demand",
        color: "red",
        bars: 4,
        icon: "/images/console-operator.svg",
    },
    {
        title: "Stage Technician",
        demand: "Steady Demand",
        color: "orange",
        bars: 3,
        icon: "/images/stage-technician.svg",
    },
    {
        title: "RF Technician",
        demand: "Growing Demand",
        color: "green",
        bars: 3,
        icon: "/images/rf-technician.svg",
    },
    {
        title: "Product Specialist",
        demand: "Growing Demand",
        color: "blue",
        bars: 3,
        icon: "/images/product-specialist.svg",
    },
];

const featureCards = [
    {
        title: "Industry Connections",
        description:
            "Access top festivals, production houses & rental companies.",
        icon: "/images/industry-connections.svg",
        className: "connection",
    },
    {
        title: "Internships & Placements",
        description:
            "Real opportunities that shape your professional journey.",
        icon: "/images/internships-placements.svg",
        className: "placement",
    },
];

function CareerPaths() {
    return (
        <section
            id="career-paths"
            className="career-paths-section"
        >
            <div className="career-paths-container">

                {/* =================================================
                    LEFT CONTENT
                ================================================= */}

                <div className="career-paths-left">

                    {/* LABEL */}

                    <div className="career-paths-label">
                        OUTCOMES &amp; CAREER PATHS
                    </div>


                    {/* TITLE */}

                    <h2 className="career-paths-title">
                        Your Path to a
                        <br />
                        <span>Pro Audio</span> Career
                    </h2>


                    {/* DESCRIPTION */}

                    <p className="career-paths-description">
                        Our network connects you to top festivals,
                        touring crews, production houses and rental
                        companies. Get direct exposure to the event
                        industry through internships and placements.
                    </p>


                    {/* =================================================
                        FEATURE CARDS
                    ================================================= */}

                    <div className="career-feature-grid">

                        {featureCards.map((feature) => (
                            <div
                                className="career-feature-card"
                                key={feature.title}
                            >

                                <div
                                    className={`career-feature-icon ${feature.className}`}
                                >
                                    <img
                                        src={feature.icon}
                                        alt=""
                                    />
                                </div>


                                <div className="career-feature-text">

                                    <h3>
                                        {feature.title}
                                    </h3>

                                    <p>
                                        {feature.description}
                                    </p>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>


                {/* =================================================
                    RIGHT CAREER CARDS
                ================================================= */}

                <div className="career-card-grid">

                    {careerPaths.map((career) => (
                        <div
                            key={career.title}
                            className={`career-card ${career.color}`}
                        >

                            {/* ICON */}

                            <div className="career-card-icon">

                                <img
                                    src={career.icon}
                                    alt=""
                                />

                            </div>


                            {/* TITLE */}

                            <h3>
                                {career.title}
                            </h3>


                            {/* DEMAND */}

                            <p className="career-demand">
                                {career.demand}
                            </p>


                            {/* DEMAND BARS */}

                            <div className="career-bars">

                                {[0, 1, 2, 3, 4].map(
                                    (bar) => (
                                        <span
                                            key={bar}
                                            className={
                                                bar <
                                                career.bars
                                                    ? "filled"
                                                    : ""
                                            }
                                        />
                                    )
                                )}

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default CareerPaths;
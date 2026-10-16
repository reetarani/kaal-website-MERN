
import "./IndustryGrowth.css";

const growthStats = [
    {
        id: 1,
        icon: "↗",
        value: "₹12,000",
        suffix: "+",
        title: "crore market in 2024",
        description: "India's live events industry",
    },
    {
        id: 2,
        icon: "↑",
        value: "19",
        suffix: "%",
        title: "CAGR projected",
        description: "Over the next three years from 2024",
    },
    {
        id: 3,
        icon: "◷",
        value: "6",
        suffix: " months",
        title: "Start Working on Live Shows",
        description: "Build skills through practical learning",
    },
];

const growthPeriods = [
    {
        period: "2015 – 2020",
        growth: "14% Growth",
        width: "54%",
        color: "light",
    },
    {
        period: "2020 – 2025",
        growth: "28% Growth",
        width: "67%",
        color: "medium",
    },
    {
        period: "2025 – 2030",
        growth: "40% Growth",
        width: "100%",
        color: "dark",
    },
];

function IndustryGrowth() {
    return (
        <section className="industry-growth-section">
            <div className="industry-growth-container">

                {/* LEFT CONTENT */}
                <div className="industry-growth-main">

                    <div className="industry-growth-label">
                        <span />
                        THE INDUSTRY IS GROWING FAST
                    </div>

                    <h2 className="industry-growth-title">
                        A bigger stage.
                        <br />
                        A future to build.
                    </h2>

                    {/* STATISTICS */}
                    <div className="industry-growth-stats">
                        {growthStats.map((stat) => (
                            <article
                                className="industry-growth-stat-card"
                                key={stat.id}
                            >
                                <div className="industry-growth-icon">
                                    {stat.icon}
                                </div>

                                <h3 className="industry-growth-stat-value">
                                    {stat.value}
                                    <span>{stat.suffix}</span>
                                </h3>

                                <p className="industry-growth-stat-title">
                                    {stat.title}
                                </p>

                                <p className="industry-growth-stat-description">
                                    {stat.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                {/* RIGHT GROWTH PANEL */}
                <aside className="industry-growth-panel">

                    <div className="industry-growth-panel-icon">
                        ↗
                    </div>

                    <h3 className="industry-growth-panel-title">
                        Industry Growth by
                        <br />
                        Period
                    </h3>

                    <div className="industry-growth-periods">
                        {growthPeriods.map((item) => (
                            <div
                                className="industry-growth-period-item"
                                key={item.period}
                            >
                                <div className="industry-growth-period-info">
                                    <span>{item.period}</span>
                                    <strong>{item.growth}</strong>
                                </div>

                                <div className="industry-growth-bar">
                                    <span
                                        className={`growth-bar-${item.color}`}
                                        style={{
                                            width: item.width,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="industry-growth-note">
                        Average annual growth: 9% per
                        year (way faster than traditional
                        careers)
                    </div>

                </aside>
            </div>
        </section>
    );
}

export default IndustryGrowth;

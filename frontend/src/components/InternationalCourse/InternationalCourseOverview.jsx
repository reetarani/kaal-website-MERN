
import { useState } from "react";
import "./InternationalCourseOverview.css";

const courses = {
    audio: {
        label: "Pro Audio",
        icon: "/images/course-icons/pro-audio.svg",
        title: "Learn for the reality of live sound.",
        description:
            "Explore Pro Audio at KAAL: a practical route into live sound engineering, from understanding audio systems to working behind the console.",
        points: [
            <>
                Build your understanding of{" "}
                <strong>live sound fundamentals.</strong>
            </>,
            <>
                Connect technical knowledge with{" "}
                <strong>practical training.</strong>
            </>,
            <>
                Learn in an environment focused on{" "}
                <strong>live events.</strong>
            </>,
        ],
    },

    lights: {
        label: "Pro Lights",
        icon: "/images/course-icons/pro-lights.svg",
        title: "Learn for the reality of live lights.",
        description:
            "Explore Pro Lights at KAAL: a practical route into live lighting design, from understanding lighting fixtures to working behind the console.",
        points: [
            <>
                Build your understanding of{" "}
                <strong>live lighting fundamentals.</strong>
            </>,
            <>
                Connect technical knowledge with{" "}
                <strong>practical training.</strong>
            </>,
            <>
                Learn in an environment focused on{" "}
                <strong>live events.</strong>
            </>,
        ],
    },

    visuals: {
        label: "Pro Visuals",
        icon: "/images/course-icons/pro-visuals.svg",
        title: "Learn for the reality of live visuals.",
        description:
            "Explore Pro Visuals at KAAL: a practical route into live visuals programming, from understanding LED fixtures to visual storytelling.",
        points: [
            <>
                Build your understanding of{" "}
                <strong>live visual fundamentals.</strong>
            </>,
            <>
                Connect technical knowledge with{" "}
                <strong>practical training.</strong>
            </>,
            <>
                Learn in an environment focused on{" "}
                <strong>live events.</strong>
            </>,
        ],
    },
};

function InternationalCourseOverview() {
    const [selectedCourse, setSelectedCourse] = useState("audio");
    const [currency, setCurrency] = useState("INR");

    const course = courses[selectedCourse];

    // Confirm the official international fees before publishing.
    const fees = {
        INR: {
            amount: 985000,
            symbol: "₹",
            locale: "en-IN",
        },
        USD: {
            amount: null,
            symbol: "$",
            locale: "en-US",
        },
        EUR: {
            amount: null,
            symbol: "€",
            locale: "de-DE",
        },
    };

    const fee = fees[currency];

    const formattedFee =
        fee.amount !== null
            ? `${fee.symbol}${fee.amount.toLocaleString(fee.locale)}`
            : "Contact admissions";

    return (
        <section
            className="international-overview"
            id="course-fees"
        >
            <div className="international-overview-container">

                {/* Left: Course overview */}
                <article className="international-overview-course-card">
                    <p className="international-overview-eyebrow">
                        BUILD YOUR CRAFT IN INDIA
                    </p>

                    <div
                        className="international-overview-course-tabs"
                        role="tablist"
                        aria-label="Choose a course"
                    >
                        {Object.entries(courses).map(([key, item]) => (
                            <button
                                key={key}
                                type="button"
                                role="tab"
                                aria-selected={selectedCourse === key}
                                className={
                                    selectedCourse === key
                                        ? "international-overview-tab active"
                                        : "international-overview-tab"
                                }
                                onClick={() => setSelectedCourse(key)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="international-overview-icon">
                        <img
                            className="international-overview-course-icon"
                            src={course.icon}
                            alt={`${course.label} icon`}
                        />
                    </div>

                    <h2>{course.title}</h2>

                    <p className="international-overview-description">
                        {course.description}
                    </p>

                    <ul className="international-overview-points">
                        {course.points.map((point, index) => (
                            <li key={index}>
                                <span
                                    className="international-overview-check"
                                    aria-hidden="true"
                                >
                                    ✓
                                </span>

                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>

                    <a
                        className="international-overview-interest-link"
                        href="#international-enquiry"
                    >
                        Interested in {course.label}? Ask us ↗
                    </a>
                </article>

                {/* Right: International fees */}
                <aside className="international-overview-fees-card">
                    <p className="international-overview-fees-eyebrow">
                        {course.label.toUpperCase()} · INTERNATIONAL FEE
                    </p>

                    <h2 className="international-overview-fee">
                        {formattedFee}
                    </h2>

                    <span className="international-overview-tax-note">
                        {currency === "INR"
                            ? "Indian rupees · GST included"
                            : "Fee in this currency available from admissions"}
                    </span>

                    <div className="international-overview-currency">
                        <label htmlFor="international-currency">
                            Currency
                        </label>

                        <select
                            id="international-currency"
                            value={currency}
                            onChange={(event) =>
                                setCurrency(event.target.value)
                            }
                        >
                            <option value="INR">INR</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                        </select>
                    </div>

                    <div className="international-overview-fee-detail">
                        <h3>Plan your payment</h3>

                        <p>
                            Contact admissions for the detailed payment
                            schedule and available payment options.
                        </p>
                    </div>

                    <div className="international-overview-fee-detail">
                        <h3>Confirm your next intake</h3>

                        <p>
                            Ask for current batch dates, class timings,
                            and availability before making travel
                            arrangements.
                        </p>
                    </div>

                    <a
                        href="#international-enquiry"
                        className="international-overview-request-button"
                    >
                        Request course details ↗
                    </a>

                    <p className="international-overview-fee-disclaimer">
                        Confirm the current course fee, taxes, and
                        inclusions with KAAL admissions before applying.
                    </p>
                </aside>

            </div>
        </section>
    );
}

export default InternationalCourseOverview;

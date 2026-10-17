
import "./InternationalAdmissionsSupport.css";

const supportItems = [
    "Application and documentation process",
    "Fee and payment information",
    "Batch and course schedule details",
    "Pre-arrival guidance",
    "Support throughout the admission process",
];

function InternationalAdmissionsSupport() {
    return (
        <section
            className="international-admissions-support"
            id="international-enquiry"
        >
            <div className="international-admissions-container">
                {/* Left content */}
                <div className="international-admissions-content">
                    <div
                        className="international-admissions-icon"
                        aria-hidden="true"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
                            <rect x="3" y="12" width="5" height="7" rx="2" />
                            <rect x="16" y="12" width="5" height="7" rx="2" />
                            <path d="M16 19a4 4 0 0 1-4 3h-1" />
                        </svg>
                    </div>

                    <p className="international-admissions-eyebrow">
                        WITH YOU FROM DAY ONE
                    </p>

                    <h2>Admissions support, made personal.</h2>

                    <p className="international-admissions-description">
                        Our admissions team will assist international
                        students at each step of joining KAAL.
                    </p>

                    <p className="international-admissions-description">
                        From your first enquiry to joining your first class,
                        our team is here to help make your transition to
                        KAAL as smooth as possible.
                    </p>

                    <a
                        href="#contact"
                        className="international-admissions-button"
                    >
                        SPEAK TO INTERNATIONAL ADMISSIONS
                        <span aria-hidden="true">↗</span>
                    </a>
                </div>

                {/* Right image and support card */}
                <div className="international-admissions-visual">
                    <div className="international-admissions-photo">
                        <img
                            src="/images/international-students.png"
                            alt="KAAL students together after their training"
                            loading="lazy"
                        />
                    </div>

                    <div className="international-admissions-help-card">
                        <h3>HOW WE CAN HELP</h3>
                        <span className="international-admissions-underline" />

                        <ul>
                            {supportItems.map((item) => (
                                <li key={item}>
                                    <span
                                        className="international-admissions-check"
                                        aria-hidden="true"
                                    >
                                        ✓
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InternationalAdmissionsSupport;

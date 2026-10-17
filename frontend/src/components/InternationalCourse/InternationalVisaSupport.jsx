
import "./InternationalVisaSupport.css";

const visaHelpItems = [
    "Guidance on the appropriate visa category for your course duration and requirements.",
    "Course-related letters and supporting documents, where applicable, to ensure your application is complete.",
    "Pre-arrival information for students travelling to Bengaluru, including accommodation and travel guidance.",
];

function InternationalVisaSupport() {
    return (
        <section className="international-visa-support">
            <div className="international-visa-container">
                <header className="international-visa-header">
                    <p>INTERNATIONAL STUDENT SUPPORT</p>
                    <h2>Visa Support &amp; Guidance</h2>
                </header>

                <div className="international-visa-grid">
                    <article className="international-visa-intro-card">
                        <div className="international-visa-icon">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                aria-hidden="true"
                            >
                                <path d="M6 3h8l5 5v13H6z" />
                                <path d="M14 3v5h5M9 13h7M9 16h7M9 10h2" />
                            </svg>
                        </div>

                        <p className="international-visa-eyebrow">
                            PREPARE FOR YOUR JOURNEY
                        </p>

                        <h3>Visa support<br />&amp; guidance.</h3>

                        <p className="international-visa-description">
                            KAAL provides comprehensive guidance and
                            documentation support to help international
                            students navigate the visa process related to
                            their course and stay in India.
                        </p>
                    </article>

                    <div className="international-visa-right">
                        <article className="international-visa-help-card">
                            <h3>OUR TEAM CAN ASSIST WITH</h3>

                            <ul>
                                {visaHelpItems.map((item) => (
                                    <li key={item}>
                                        <span aria-hidden="true">✓</span>
                                        <p>{item}</p>
                                    </li>
                                ))}
                            </ul>
                        </article>

                        <aside className="international-visa-notice">
                            <p>
                                Please note: Visa approval and issuance are
                                subject to the applicable Government of India
                                rules and the decision of the relevant
                                authorities. KAAL does not guarantee visa
                                approval.
                            </p>
                        </aside>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InternationalVisaSupport;

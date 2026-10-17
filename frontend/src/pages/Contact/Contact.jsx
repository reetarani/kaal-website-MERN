
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ContactForm from "../../components/Contact/ContactForm";
import FAQ from "../../components/FAQ/FAQ";
import "./Contact.css";

function Contact() {
    return (
        <>
            <Header />

            <main>
                <section className="get-in-touch-section">
                    <div className="get-in-touch-container">
                        {/* Left side: image and contact details */}
                        <div className="get-in-touch-left">
                            <div className="get-in-touch-image-card">
                                <img
                                    src="/images/get-in-touch.png"
                                    alt="KAAL Academy campus and learning facilities"
                                />

                                <div className="get-in-touch-image-overlay" />

                                <div className="get-in-touch-image-content">
                                    <span className="get-in-touch-image-label">
                                        VISIT OUR SPACE
                                    </span>

                                    <h2>
                                        Experience state-of-the-art labs
                                        and production suites.
                                    </h2>
                                </div>
                            </div>

                            <div className="get-in-touch-info">
                                {/* Address */}
                                <div className="get-in-touch-info-item">
                                    <div className="get-in-touch-icon">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            width="20"
                                            height="20"
                                            aria-hidden="true"
                                        >
                                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                            <circle cx="12" cy="10" r="2.5" />
                                        </svg>
                                    </div>

                                    <div className="get-in-touch-info-content">
                                        <span className="get-in-touch-info-label">
                                            CAMPUS ADDRESS
                                        </span>

                                        <p>
                                            2nd Floor, Nandana Plaza,
                                            St. Mark's Road,
                                            Shanthala Nagar, Ashok Nagar,
                                            Bengaluru, Karnataka 560001.
                                        </p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="get-in-touch-info-item">
                                    <div className="get-in-touch-icon">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            width="20"
                                            height="20"
                                            aria-hidden="true"
                                        >
                                            <rect
                                                x="3"
                                                y="5"
                                                width="18"
                                                height="14"
                                                rx="2"
                                            />
                                            <path d="m4 7 8 6 8-6" />
                                        </svg>
                                    </div>

                                    <div className="get-in-touch-info-content">
                                        <span className="get-in-touch-info-label">
                                            ADMISSIONS EMAIL
                                        </span>

                                        <p>
                                            <a href="mailto:admin@kaal.co">
                                                admin@kaal.co
                                            </a>
                                        </p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="get-in-touch-info-item">
                                    <div className="get-in-touch-icon">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            width="20"
                                            height="20"
                                            aria-hidden="true"
                                        >
                                            <path d="M7 3h3l2 5-2.5 2a15 15 0 0 0 4.5 4.5l2-2.5 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 5 5a2 2 0 0 1 2-2Z" />
                                        </svg>
                                    </div>

                                    <div className="get-in-touch-info-content">
                                        <span className="get-in-touch-info-label">
                                            ADMISSIONS HELPLINE
                                        </span>

                                        <p>
                                            Contact the admissions team
                                            for the current helpline number.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right side: existing form */}
                        <ContactForm
                            eyebrow="GET IN TOUCH"
                            title="For queries, campus tours & admissions."
                        />
                    </div>
                </section>

                <FAQ type="contact" />

            </main>

            <Footer />
        </>
    );
}

export default Contact;

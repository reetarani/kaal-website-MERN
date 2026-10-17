
import "./InternationalAbout.css";

function InternationalAbout() {
    return (
        <section className="international-about" id="life-at-kaal">
            <div className="international-about-container">
                {/* Left heading and decorative elements */}
                <div className="international-about-heading">
                    <div className="international-about-circle" />
                    <div className="international-about-dot" />
                    <div className="international-about-dotted-line" />

                    <p className="international-about-eyebrow">
                        <span />
                        FROM INDIA TO THE WORLD
                    </p>

                    <h2>
                        Your ambition.
                        <br />
                        A global stage.
                    </h2>
                </div>

                {/* Right content card */}
                <div className="international-about-card">
                    <p className="international-about-intro">
                        <strong>At KAAL</strong> – Kadence Academy of Audio
                        &amp; Lights, international students get the
                        opportunity to learn through hands-on training,
                        industry-led education and practical exposure to
                        professional equipment used in concerts worldwide.
                    </p>

                    <p className="international-about-description">
                        Whether you're looking to start a career in live
                        events or add specialised technical skills to your
                        existing experience, KAAL can be your gateway to the
                        Indian live entertainment ecosystem.
                    </p>

                    <div className="international-about-actions">
                        <a
                            href="#course-fees"
                            className="international-about-button"
                        >
                            Explore international programmes
                            <span aria-hidden="true">→</span>
                        </a>

                        <span className="international-about-tagline">
                            Learn · Practise · Perform
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InternationalAbout;

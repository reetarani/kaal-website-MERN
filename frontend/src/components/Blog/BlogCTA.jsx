
import { Link } from "react-router-dom";
import "./BlogCTA.css";

function BlogCTA() {
    return (
        <section className="journal-cta-section">
            <div className="journal-cta-card">
                <div className="journal-cta-content">
                    <p className="journal-cta-eyebrow">
                        TAKE YOUR CURIOSITY FURTHER
                    </p>

                    <h2>
                        From reading about it.
                        <br />
                        To being part of it.
                    </h2>

                    <p className="journal-cta-description">
                        Explore practical learning in Sound, Light &amp; AV.
                    </p>
                </div>

                <div className="journal-cta-actions">
                    <Link
                        to="/courses"
                        className="journal-cta-button journal-cta-button-primary"
                    >
                        Explore courses <span>↗</span>
                    </Link>

                    <Link
                        to="/contact"
                        className="journal-cta-button journal-cta-button-secondary"
                    >
                        Talk to KAAL <span>↗</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default BlogCTA;

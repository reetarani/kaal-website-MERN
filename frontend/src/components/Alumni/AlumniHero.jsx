import { Link } from "react-router-dom";
import "./AlumniHero.css";

function AlumniHero() {
    return (
        <section className="alumni-hero">
            <div className="alumni-hero-container">
                {/* LEFT CONTENT */}
                <div className="alumni-hero-content">
                    <p className="alumni-hero-eyebrow">
                        THE KAAL ALUMNI COMMUNITY
                    </p>

                    <h1 className="alumni-hero-title">
                        Join
                        <br />
                        the <span>crew.</span>
                    </h1>

                    <p className="alumni-hero-description">
                        The course ends. The connection stays.
                        <br />
                        A place to exchange ideas, keep learning, and stay close to
                        <br className="alumni-hero-desktop-break" />
                        the world of live shows.
                    </p>

                    <Link
                        to="/alumni/forum"
                        className="alumni-hero-button"
                    >
                        <span>Explore the forum</span>
                        <span className="alumni-hero-button-arrow">↗</span>
                    </Link>
                </div>

                {/* RIGHT: ALUMNI PORTRAITS */}
                
                <div className="alumni-hero-visual">
                    <img
                        src="/images/alumni/alumni-figure.png"
                        alt="KAAL alumni community"
                        className="alumni-hero-combined-image"
                    />

                    <p className="alumni-hero-caption">
                        Different journeys. A shared beginning at KAAL.
                    </p>
                </div>

            </div>
        </section>
    );
}

export default AlumniHero;
import "./Hero.css";

function Hero() {
    return (
        <section className="hero">

            {/* Background Video */}
            <video
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
            >
                <source
                    src="/videos/kaal-hero.mp4"
                    type="video/mp4"
                />
                Your browser does not support the video tag.
            </video>

            {/* Dark overlay */}
            <div className="hero-overlay"></div>

            {/* Hero content */}
            <div className="hero-content">

                <img
                    src="/images/KaalLogo_Ver2_White_trnsprnt-02.png"
                    alt="Kaal Academy of Audio and Lights"
                    className="hero-logo"
                />

                <h1>
                    Your Career in Pro Audio,
                    <br />
                    Lighting and AV Starts Here
                </h1>

                <a
                    href="#contact"
                    className="hero-button"
                >
                    GET IN TOUCH
                    <span>↗</span>
                </a>

            </div>

        </section>
    );
}

export default Hero;
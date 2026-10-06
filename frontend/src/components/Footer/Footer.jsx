import "./Footer.css";

function Footer() {
    return (
        <footer className="site-footer">

            <div className="footer-container">

                {/* =========================
                    BRAND
                ========================= */}
                <div className="footer-brand">

                    <img
                        src="/images/kaal-logo.png"
                        alt="Kaal Academy of Audio and Lights"
                        className="footer-kaal-logo"
                    />

                    <div className="initiative-title">
                        INITIATIVE BY
                    </div>

                    <div className="initiative-logos">

                        <div className="initiative-logo">
                            <img
                                src="/images/kadence-logo.png"
                                alt="Kadence"
                            />
                        </div>

                        <div className="initiative-logo">
                            <img
                                src="/images/pro-sound-logo.png"
                                alt="Pro Sound"
                            />
                        </div>

                    </div>


                    {/* BROCHURE */}

                    <button
                        type="button"
                        className="brochure-button"
                    >

                        <span
                            className="brochure-download-icon"
                            aria-hidden="true"
                        >
                            <img
                                src="/images/download.svg"
                                alt=""
                            />
                        </span>

                        <span className="brochure-text">
                            Download brochure
                        </span>

                        <span
                            className="brochure-chevron"
                            aria-hidden="true"
                        ></span>

                    </button>

                </div>


                {/* =========================
                    QUICK LINKS
                ========================= */}
                <div className="footer-column">

                    <h3>
                        QUICK LINKS
                    </h3>

                    <nav className="footer-links">

                        <a href="/courses">
                            Courses
                        </a>

                        <a href="/faculty">
                            Faculty
                        </a>

                        <a href="/campus-experience">
                            Campus &amp; Experience
                        </a>

                        <a href="/gallery">
                            Gallery
                        </a>

                        <a href="/careers">
                            Careers
                        </a>

                    </nav>

                </div>


                {/* =========================
                    CONTACT
                ========================= */}
                <div className="footer-column">

                    <h3>
                        CONTACT US
                    </h3>

                    <div className="contact-details">

                        {/* EMAIL */}

                        <div className="contact-item">

                            <span
                                className="contact-icon contact-email-icon"
                                aria-hidden="true"
                            >
                                <img
                                    src="/images/email.svg"
                                    alt=""
                                />
                            </span>

                            <a href="mailto:admin@kaal.co">
                                admin@kaal.co
                            </a>

                        </div>


                        {/* PHONE */}

                        <div className="contact-item">

                            <span
                                className="contact-icon contact-phone-icon"
                                aria-hidden="true"
                            >
                                <img
                                    src="/images/phone.svg"
                                    alt=""
                                />
                            </span>

                            <a href="tel:+917411183950">
                                7411183950
                            </a>

                        </div>

                    </div>

                </div>


                {/* =========================
                    LOCATION
                ========================= */}
                <div className="footer-column location-column">

                    <h3>
                        FIND US AT
                    </h3>

                    <p className="footer-address">
                        2nd Floor, Manandi Plaza, St Mark&apos;s Rd,
                        Shanthala Nagar, Ashok Nagar,
                        Bengaluru, Karnataka 560001
                    </p>

                    <div className="map-wrapper">

                        <iframe
                            title="Kaal Academy of Audio and Lights location"
                            src="https://www.google.com/maps?q=Manandi%20Plaza%20St%20Mark's%20Road%20Bengaluru&output=embed"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />

                    </div>

                </div>

            </div>


            {/* =========================
                FOOTER BOTTOM
            ========================= */}
            <div className="footer-bottom">

                <p>
                    © 2026 KAAL. All rights reserved.
                </p>


                <div className="social-links">

                    {/* FACEBOOK */}

                    <a
                        href="#"
                        aria-label="Facebook"
                    >
                        <img
                            src="/images/facebook.svg"
                            alt=""
                        />
                    </a>


                    {/* INSTAGRAM */}

                    <a
                        href="#"
                        aria-label="Instagram"
                    >
                        <img
                            src="/images/instagram.svg"
                            alt=""
                        />
                    </a>


                    {/* YOUTUBE */}

                    <a
                        href="#"
                        aria-label="YouTube"
                    >
                        <img
                            src="/images/youtube.svg"
                            alt=""
                        />
                    </a>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
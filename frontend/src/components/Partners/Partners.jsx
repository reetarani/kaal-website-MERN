import "./Partners.css";

function Partners() {
    const partnerLogos = [
        {
            src: "/images/partners/logo-12.png",
            alt: "Partner",
            className: "green-logo",
        },
        {
            src: "/images/partners/logo-8.png",
            alt: "JBL",
            className: "jbl-logo",
        },
        {
            src: "/images/partners/logo-4.png",
            alt: "Shure",
            className: "shure-logo",
        },
        {
            src: "/images/partners/logo-10.png",
            alt: "d&b audiotechnik",
            className: "db-logo",
        },
        {
            src: "/images/partners/logo-16.png",
            alt: "Allen & Heath",
            className: "allen-logo",
        },
        {
            src: "/images/partners/logo-11.png",
            alt: "DiGiCo",
            className: "digico-logo",
        },
    ];

    return (
        <section className="partners-section">

            {/* =========================
                HEADING
            ========================= */}
            <div className="partners-heading">
                OUR PARTNERS
            </div>

            {/* =========================
                LOGO SLIDER
            ========================= */}
            <div className="partners-slider">

                <div className="partners-track">

                    {/* First set */}
                    <div className="partners-group">

                        {partnerLogos.map((logo, index) => (
                            <div
                                className={`partner-logo ${logo.className}`}
                                key={`first-${index}`}
                            >
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                />
                            </div>
                        ))}

                    </div>

                    {/* Duplicate set for seamless loop */}
                    <div
                        className="partners-group"
                        aria-hidden="true"
                    >

                        {partnerLogos.map((logo, index) => (
                            <div
                                className={`partner-logo ${logo.className}`}
                                key={`second-${index}`}
                            >
                                <img
                                    src={logo.src}
                                    alt=""
                                />
                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Partners;
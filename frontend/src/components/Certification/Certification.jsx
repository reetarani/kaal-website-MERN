import "./Certification.css";

function Certification() {
    return (
        <section
            id="certification"
            className="certification-section"
        >
            <div className="certification-container">

                {/* =========================================
                    LEFT CONTENT
                ========================================= */}

                <div className="certification-content">

                    <div className="certification-label">
                        <span className="certification-dot"></span>

                        <span>
                            GET CERTIFIED
                        </span>
                    </div>


                    <h2 className="certification-title">
                        A qualification
                        <br />
                        recognised by the
                        <br />
                        Government of India.
                    </h2>


                    <p className="certification-description">
                        On successful completion of the Pro Audio
                        program, you will receive a recognised
                        certificate that supports your entry into
                        the professional live-event industry.
                    </p>


                    {/* =====================================
                        ACCREDITATION LOGOS
                    ===================================== */}

                    <div className="certification-logos">

                        <img
                            src="/images/govt-logo.png"
                            alt="Accreditation and certification logos"
                        />

                    </div>

                </div>


                {/* =========================================
                    RIGHT CERTIFICATE
                ========================================= */}

                <div className="certification-image-wrapper">

                    <img
                        src="/images/pro-audio-certificate.png"
                        alt="KAAL Pro Audio Certificate"
                        className="certification-image"
                    />

                </div>

            </div>
        </section>
    );
}

export default Certification;
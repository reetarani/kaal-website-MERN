import "./AccessPass.css";

function AccessPass() {
    const benefits = [
        {
            icon: "↗",
            title: "Master Classes & Workshop",
            description:
                "New topics as the industry shifts, free for life.",
        },
        {
            icon: "◫",
            title: "Campus & Equipment",
            description:
                "Learn every new console and rig as it lands.",
        },
        {
            icon: "♟",
            title: "Stage and people",
            description:
                "Stay plugged into the crews and venues you trained with.",
        },
    ];

    return (
        <section className="access-pass-section">

            <div className="access-pass-card">

                {/* =====================================================
                    TOP HEADER
                ===================================================== */}

                <div className="access-pass-top">

                    <span className="access-pass-label">
                        KAAL · ACCESS PASS
                    </span>

                    <div className="access-pass-mark">
                       <img src="/images/kaal-favicon.png" alt="kaal favicon" />
                    </div>

                </div>


                {/* =====================================================
                    MAIN CONTENT
                ===================================================== */}

                <div className="access-pass-content">

                    {/* =================================================
                        LEFT
                    ================================================= */}

                    <div className="access-pass-left">

                        <h2>
                            You <span>graduate</span> once.
                            <br />
                            You stay current
                            <br />
                            <span>forever.</span>
                        </h2>


                        {/* Lifetime Access Card */}

                        <div className="lifetime-access-card">

                            <div className="lifetime-title">

                                <span className="infinity-icon">
                                    ∞
                                </span>

                                <span>
                                    Lifetime Access
                                </span>

                            </div>

                            <p>
                                Keep access to campus, workshop schedules,
                                and master classes forever with no expiry
                                date.
                            </p>

                        </div>

                    </div>


                    {/* =================================================
                        RIGHT
                    ================================================= */}

                    <div className="access-pass-right">

                        <div className="access-pass-description">

                            <p>
                                Alumni keep access to the campus, the
                                workshops, and new gear as it comes in.
                                And to the people. Faculty, past batches,
                                and the companies they work with.
                            </p>

                            <strong>
                                In this industry, most work comes through
                                someone you know.
                            </strong>

                        </div>


                        {/* Benefits */}

                        <div className="access-pass-benefits">

                            {benefits.map((benefit) => (
                                <div
                                    className="access-benefit"
                                    key={benefit.title}
                                >

                                    <div className="access-benefit-icon">
                                        {benefit.icon}
                                    </div>

                                    <div className="access-benefit-content">

                                        <h3>
                                            {benefit.title}
                                        </h3>

                                        <p>
                                            {benefit.description}
                                        </p>

                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>

                </div>


                {/* =====================================================
                    BOTTOM DECORATION
                ===================================================== */}

                <div className="access-pass-bottom"></div>

            </div>

        </section>
    );
}

export default AccessPass;
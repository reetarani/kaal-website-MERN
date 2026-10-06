import "./CourseOverview.css";

function CourseOverview() {
    return (
        <section
            id="course-overview"
            className="course-overview-section"
        >
            <div className="course-overview-container">

                {/* LEFT CONTENT */}
                <div className="course-overview-content">

                    <span className="course-overview-eyebrow">
                        COURSE OVERVIEW
                    </span>

                    <h2>
                        Built for the reality of
                        <br />
                        live sound.
                    </h2>

                    <p>
                        The complete offline program runs for nine months across
                        three focused trimesters—foundation, industry internship
                        and advanced console training.
                    </p>

                </div>

                {/* RIGHT FEE CARD */}
                <div className="course-fees-card">

                    <div className="course-fees-inner">

                        <span className="course-fees-label">
                            COURSE FEES · GST INCLUDED
                        </span>

                        {/* DOMESTIC */}
                        <div className="course-fees-domestic">

                            <span className="course-student-type">
                                Domestic students
                            </span>

                            <h3>₹3,75,000</h3>

                            <span className="course-saving">
                                Save ₹50,000 with upfront payment
                            </span>

                            <p>
                                Payable across 3 Months or If paid upfront,
                                a saving of Rs 50,000 is applied. For the
                                detailed payment schedule and available payment
                                options, contact our admissions.
                            </p>

                        </div>

                        {/* DIVIDER */}
                        <div className="course-fees-divider"></div>

                        {/* INTERNATIONAL */}
                        <div className="course-fees-international">

                            <span className="course-student-type">
                                International students
                            </span>

                            <h3>₹9,85,000</h3>

                            <p>
                                GST included. International admission
                                requirements apply.
                            </p>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default CourseOverview;
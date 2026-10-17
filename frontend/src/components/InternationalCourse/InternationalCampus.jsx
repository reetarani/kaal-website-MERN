
import "./InternationalCampus.css";

function InternationalCampus() {
    return (
        <section className="international-campus">
            <div className="international-campus-container">
                <div className="international-campus-image">
                    <img
                        src="/images/international-campus.png"
                        alt="KAAL students learning on professional audio equipment"
                        loading="lazy"
                    />
                </div>

                <div className="international-campus-content">
                    <div className="international-campus-logo">
                        <img
                            src="/images/kaal-mark.png"
                            alt="KAAL"
                        />
                    </div>

                    <p className="international-campus-eyebrow">
                        YOUR LEARNING HOME · BENGALURU
                    </p>

                    <h2>
                        A new city.
                        <br />
                        A shared passion.
                    </h2>

                    <p className="international-campus-description">
                        Study in person at KAAL and connect with people
                        who share your interest in the craft behind a show.
                    </p>

                    <div className="international-campus-divider" />

                    <h3>St. Mark’s Road, Bengaluru</h3>

                    <p className="international-campus-note">
                        Ask admissions about visiting the campus and
                        planning your stay.
                    </p>

                    <a
                        href="#international-enquiry"
                        className="international-campus-button"
                    >
                        Meet the faculty <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default InternationalCampus;

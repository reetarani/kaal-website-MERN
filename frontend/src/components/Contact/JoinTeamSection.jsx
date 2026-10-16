
import ContactForm from "./ContactForm";
import "./JoinTeamSection.css";

function JoinTeamSection() {
    return (
        <section className="join-team-section">
            <div className="join-team-container">
                <div className="join-team-content">
                    <p className="join-team-eyebrow">
                        JOIN THE KAAL TEAM
                    </p>

                    <h2>
                        Your experience.
                        <br />
                        Someone’s
                        <br />
                        <span>next chapter.</span>
                    </h2>

                    <p className="join-team-description">
                        Interested in teaching or contributing to KAAL?
                        Introduce yourself for consideration when a suitable
                        role opens.
                    </p>

                    <div className="join-team-note">
                        <strong>
                            Different perspectives belong here.
                        </strong>
                        <p>
                            KAAL welcomes diverse backgrounds and is an equal
                            opportunity employer.
                        </p>
                    </div>


                <div className="join-team-promo">
                    <div className="join-team-promo-top">
                        <span className="join-team-promo-label">
                            MAKE ROOM FOR THE
                            <br />
                            NEXT GENERATION
                        </span>

                        <img
                            src="/images/sound-wave.svg"
                            alt=""
                            className="join-team-promo-symbol"
                        />
                    </div>

                    <div className="join-team-promo-main">
                        <h3>
                            Share your craft.
                            <br />
                            Shape a future.
                        </h3>

                        <img
                            src="/images/kaal-mark.png"
                            alt="KAAL"
                            className="join-team-promo-logo"
                        />
                    </div>

                    <div className="join-team-promo-divider"></div>

                    <p>
                        We celebrate inclusion and diversity, and KAAL is an Equal Opportunity
                        employer.
                    </p>
                </div>

                </div>

                <ContactForm
                    eyebrow="GET IN TOUCH"
                    title="For queries, campus tours & admissions."
                    defaultCourse="Pro Audio Course"
                />
            </div>
        </section>
    );
}

export default JoinTeamSection;

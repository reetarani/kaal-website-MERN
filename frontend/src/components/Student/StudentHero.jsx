import "./StudentHero.css";

function StudentHero() {
    return (
        <section className="student-hero">
            <div className="student-hero-container">
                <div className="student-hero-content">
                    <p className="student-hero-eyebrow">
                        THE KAAL COMMUNITY
                    </p>

                    <h1>
                        Different talents.
                        <br />
                        One <span>crew.</span>
                    </h1>
                </div>

                <div className="student-hero-image">
                    <img
                        src="/images/students/student-hero.png"
                        alt="KAAL students exploring audio, lighting and visual production"
                    />
                </div>
            </div>
        </section>
    );
}

export default StudentHero;
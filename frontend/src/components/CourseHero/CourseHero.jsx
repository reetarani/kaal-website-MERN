
import "./CourseHero.css";

function CourseHero() {

    return (
        <section className="course-hero">

            <div className="course-hero-background">
                <img
                    src="/images/pro-audio-hero.jpg"
                    alt=""
                />
            </div>

            <div className="course-hero-overlay"></div>


            <div className="course-hero-container">

                <div className="course-location">
                    <span></span>
                    OFFLINE CLASSES · BENGALURU
                </div>


                <h1>
                    PRO AUDIO
                    <br />
                    COURSE
                </h1>


                <h2>
                    LIVE SOUND ENGINEERING COURSE IN BENGALURU
                </h2>


                <p>
                    India's first dedicated real-world training
                    ground for live event professionals.
                </p>


                <div className="course-hero-actions">

                    <a
                        href="#apply"
                        className="course-apply-btn"
                    >
                        Apply for the course
                        <span>↗</span>
                    </a>


                    <a
                        href="#curriculum"
                        className="course-curriculum-btn"
                    >
                        Explore curriculum
                        <span>↓</span>
                    </a>

                </div>

            </div>

        </section>
    );
}

export default CourseHero;
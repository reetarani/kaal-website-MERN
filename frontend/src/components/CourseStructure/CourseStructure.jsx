import "./CourseStructure.css";

const trimesterData = [
    {
        id: 1,
        label: "1ST TRIMESTER • FOUNDATION • 3 MONTHS",
        title: "BUILD A CLEAR UNDERSTANDING OF LIVE SOUND FUNDAMENTALS.",
        description:
            "Study sound theory, audio systems, signal workflows and event safety—including trussing and rigging. Build a practical understanding of DSPs, crossovers, amplifiers, and audio networking protocols such as Dante, MADI, Optiocal, AVB and AES.",
        image: "/images/course-structure-1.jpg",
        color: "blue",
        position: "left",
    },
    {
        id: 2,
        label: "2ND TRIMESTER • INDUSTRY INTERNSHIP • 3 MONTHS",
        title: "WORK ON LIVE EVENTS IN REAL ENVIRONMENTS.",
        description:
            "Learn how professional audio crews operate on site, manage setups and execute shows under expert supervision.",
        image: "/images/course-structure-2.jpg",
        color: "green",
        position: "right",
    },
    {
        id: 3,
        label: "3RD TRIMESTER • ADVANCED TRAINING • 3 MONTHS",
        title: "Hands On Training on analog and digital consoles used in professional live production.",
        description:
            "You will mix live on flagship consoles including DiGiCo, Avid S6L, and Allen & Heath dLive and SQ-7.",
        image: "/images/course-structure-3.jpg",
        color: "purple",
        position: "left",
    },
];

function CourseStructure() {
    return (
        <section
            id="course-structure"
            className="course-structure-section"
        >
            <div className="course-structure-container">

                {/* =========================================
                    SECTION INTRO
                ========================================= */}

                <div className="course-structure-intro">

                    <div className="course-structure-label">
                        9 MONTHS • THREE TRIMESTERS
                    </div>

                    <h2 className="course-structure-title">
                        About the course
                    </h2>

                    <p className="course-structure-description">
                        Each trimester takes you closer to real
                        production conditions—building the
                        knowledge, pace and confidence expected
                        of live sound professionals.
                    </p>

                </div>


                {/* =========================================
                    TIMELINE
                ========================================= */}

                <div className="course-structure-timeline">

                    {trimesterData.map((item) => (
                        <div
                            className={`course-structure-row ${item.position}`}
                            key={item.id}
                        >

                            {/* =================================
                                IMAGE SIDE
                            ================================= */}

                            <div className="course-structure-image-column">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="course-structure-image"
                                />

                            </div>


                            {/* =================================
                                TIMELINE CENTER
                            ================================= */}

                            <div className="course-structure-line">

                                <span
                                    className={`course-structure-dot ${item.color}`}
                                ></span>

                            </div>


                            {/* =================================
                                CONTENT SIDE
                            ================================= */}

                            <div className="course-structure-content">

                                <div
                                    className={`course-structure-item-label ${item.color}`}
                                >
                                    {item.label}
                                </div>

                                <h3>
                                    {item.title}
                                </h3>

                                <p>
                                    {item.description}
                                </p>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default CourseStructure;
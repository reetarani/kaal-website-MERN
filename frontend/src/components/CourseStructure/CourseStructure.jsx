import "./CourseStructure.css";

const trimesterData = [
    {
        id: 1,
        label: "1ST TRIMESTER • FOUNDATION • 3 MONTHS",
        title: "BUILD A CLEAR UNDERSTANDING OF LIVE SOUND FUNDAMENTALS.",
        image: "/images/course-structure-1.jpg",
        color: "blue",
        position: "left",

        content: {

            bullets: [
                "Fundamentals of Events",
                "Power and Safety",
                "Trussing and rigging",
                "Mathematics",
                "Networking",
                "Equipment Maintenance",
                "Physics of Sound",
                "Loudspeakers and Management",
                "Amplifiers and DSP",
                "Mixing & Microphones "

            ]
        }
    },

    {
        id: 2,
        label: "2ND TRIMESTER • INDUSTRY INTERNSHIP • 3 MONTHS",
        title: "WORK ON LIVE EVENTS IN REAL ENVIRONMENTS.",
        image: "/images/course-structure-2.jpg",
        color: "green",
        position: "right",

        content: {
            paragraphs: [
                "Learn how professional audio crews operate on site, manage setups and execute shows under expert supervision."
            ]
        }
    },

    {
        id: 3,
        label: "3RD TRIMESTER • ADVANCED TRAINING • 3 MONTHS",
        title: "HANDS ON TRAINING ON ANALOG AND DIGITAL CONSOLES USED IN PROFESSIONAL LIVE PRODUCTION.",
        image: "/images/course-structure-3.jpg",
        color: "purple",
        position: "left",

        content: {

            bullets: [
                "Large Format Console Training",
                "Advance RF Management",
                "System Tuning & Alignment",
                "System Design "
            ]
        }
    }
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


                                {/* =================================
                                    PARAGRAPHS
                                ================================= */}

                                {item.content?.paragraphs?.map(
                                    (paragraph, index) => (

                                        <p
                                            key={`paragraph-${item.id}-${index}`}
                                        >
                                            {paragraph}
                                        </p>

                                    )
                                )}


                                {/* =================================
                                    BULLET LIST
                                ================================= */}

                                {item.content?.bullets?.length > 0 && (

                                    <ul className="course-structure-list">

                                        {item.content.bullets.map(
                                            (bullet, index) => (

                                                <li
                                                    key={`bullet-${item.id}-${index}`}
                                                >
                                                    {bullet}
                                                </li>

                                            )
                                        )}

                                    </ul>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default CourseStructure;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Courses.css";

const courses = [
    {
        id: 1,
        slug: "pro-audio",
        image: "/images/pro-audio.png",
        type: "audio",
        title: "PRO AUDIO",

        shortDescription:
            "Master live sound, mixing and full-show execution.",

        longDescription:
            "LEARN THE FUNDAMENTALS OF LIVE SOUND AND AUDIO PHYSICS, UNDERSTAND PROFESSIONAL SPEAKER SYSTEMS, WORK ON LIVE EVENTS AND LEARN MIXING, MONITOR ENGINEERING, SYSTEM ALIGNMENT AND COMPLETE LIVE SHOW PRODUCTION WORKFLOWS.",

        duration: "9 Months",
        qualification: "Class 12 or Equivalent",
    },

    {
        id: 2,
        slug: "pro-light",
        image: "/images/pro-light.png",
        type: "light",
        title: "PRO LIGHT",

        shortDescription:
            "Learn stage lighting, console operation and live event workflows.",

        longDescription:
            "LEARN TO OPERATE PROFESSIONAL LIGHTING CONSOLES, UNDERSTAND LIVE EVENT WORKFLOWS THROUGH HANDS-ON EXPERIENCE, LEARN ADVANCED LIGHTING DESIGN, PROGRAMMING, CUE EXECUTION AND MANAGING LIVE SHOW PRODUCTION ENVIRONMENTS.",

        duration: "9 Months",
        qualification: "Class 12 or Equivalent",
    },

    {
        id: 3,
        slug: "pro-visual",
        image: "/images/pro-visual.png",
        type: "visual",
        title: "PRO VISUAL",

        shortDescription:
            "Master VJing, LED walls, projection mapping and playback systems.",

        longDescription:
            "TRAIN IN LIVE VISUALS, VJING, LED WALL OPERATION, PROJECTION MAPPING, PLAYBACK SYSTEMS, AND REAL EVENT WORKFLOWS FOR CONCERTS, FESTIVALS, CLUBS, CORPORATE SHOWS, AND AV PRODUCTIONS.",

        duration: "4 Months",
        qualification: "Class 12 or Equivalent",
    },
];

const getTypeIcon = (type) => {
    if (type === "audio") {
        return "/images/audio-icon.svg";
    }

    if (type === "light") {
        return "/images/light-icon.svg";
    }

    return "/images/visual-icon.svg";
};

function Courses() {
    const navigate = useNavigate();

    // Which card is currently selected
    const [activeCourse, setActiveCourse] = useState(null);

    // Card click = show detailed content
    const handleCardClick = (courseId) => {
        setActiveCourse((current) =>
            current === courseId ? null : courseId
        );
    };

    // Button click = open course details page
    const handleExplore = (event, slug) => {
        event.stopPropagation();

        navigate(`/courses/${slug}`);
    };

    return (
        <section
            className="courses-section"
            id="courses"
        >
            <div className="courses-container">

                {/* HEADING */}
                <div className="courses-heading">

                    <div className="courses-eyebrow">

                        <span className="courses-eyebrow-dot"></span>

                        <span>
                            ABOUT COURSES
                        </span>

                    </div>

                    <h2>
                        EXPLORE OUR COURSES
                    </h2>

                </div>


                {/* COURSE CARDS */}
                <div className="courses-grid">

                    {courses.map((course) => {

                        const isActive =
                            activeCourse === course.id;

                        return (
                            <article
                                key={course.id}
                                className={`
                                    course-card
                                    course-${course.type}
                                    ${isActive ? "course-card-active" : ""}
                                `}
                                onClick={() =>
                                    handleCardClick(course.id)
                                }
                            >

                                {/* IMAGE */}
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="course-card-image"
                                />


                                {/* NORMAL / ACTIVE OVERLAY */}
                                <div className="course-card-overlay"></div>


                                {/* TOP */}
                                <div className="course-card-top">

                                    {/* ICON */}
                                   <div className="course-icon">
                                        <img
                                            src={getTypeIcon(course.type)}
                                            alt=""
                                            className="course-type-icon"
                                        />
                                    </div>


                                    {/* LOCATION */}
                                    <div className="course-location">

                                        <span>
                                            Offline Classes — Bengaluru
                                        </span>

                                        <span className="course-info">
                                            i
                                        </span>

                                    </div>

                                </div>


                                {/* CONTENT */}
                                <div className="course-card-content">

                                    {/* TITLE */}
                                    <h3>
                                        {course.title}
                                    </h3>


                                    {/* DESCRIPTION */}
                                    {!isActive ? (
                                        <p className="course-short-description">
                                            {course.shortDescription}
                                        </p>
                                    ) : (
                                        <p className="course-long-description">
                                            {course.longDescription}
                                        </p>
                                    )}


                                    {/* META */}
                                    <div className="course-meta">

                                        <span className="course-pill">

                                            <span
                                                className="pill-icon pill-clock"
                                                aria-hidden="true"
                                            ></span>

                                            <span className="pill-text">
                                                {course.duration}
                                            </span>

                                        </span>


                                        <span className="course-pill">

                                            <span
                                                className="pill-icon pill-graduate"
                                                aria-hidden="true"
                                            ></span>

                                            <span className="pill-text">
                                                {course.qualification}
                                            </span>

                                        </span>

                                    </div>


                                    {/* EXPLORE */}
                                    <button
                                        type="button"
                                        className="course-explore"
                                        onClick={(event) =>
                                            handleExplore(
                                                event,
                                                course.slug
                                            )
                                        }
                                    >

                                        <span>
                                            Explore Course
                                        </span>

                                        <span className="explore-arrow">
                                            →
                                        </span>

                                    </button>

                                </div>

                            </article>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}

export default Courses;
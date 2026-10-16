
import { useRef, useState } from "react";
import "./StudentStories.css";

const studentStories = [
    {
        id: 1,
        batch: "BATCH-2",
        name: "Rahul Rajput",
        role: "DI BOXES, 2-WAY AND 3-WAY SPEAKERS",
        image: "/images/student-stories/rahul.png",
        heading: "From the classroom to a live show.",
        description:
            "I learned to patch DI boxes, understand 2-way and 3-way speakers, and connect racks, amps, consoles, monitors, and FOH with the right cables. The team stressed teamwork and clear communication during show time. Events at JW Marriott, Aloft Hotel, and weddings gave me real-world live-show experience.",
        footerName: "Rahul Rajput",
        footerDetails: "Batch-2",
    },
    {
        id: 2,
        batch: "BATCH-2",
        name: "Anand Samudre",
        role: "RIGGING LIGHTS AND PAs",
        image: "/images/student-stories/anand.png",
        heading: "From the classroom to a live production.",
        description:
            "My first event at KAAL was a wedding Sangeet at JW Marriott, where I got hands-on experience rigging lights and PAs and learning lighting desk programming. At the SAP Annual Day, I helped set up a mini stage, handled audio and lighting, and even ran the show for two bands. These events gave me invaluable practical exposure to live sound and stage management.",
        footerName: "Anand Samudre",
        footerDetails: "Batch 02 · 2026",
    },
    {
        id: 3,
        batch: "HANDS-ON FROM THE START",
        name: "Vishal Shah",
        role: "LIVE SHOWS IN 3 MONTHS",
        image: "/images/student-stories/vishal.png",
        statistic: "06",
        heading: "From the classroom to a live production.",
        description:
            "Vishal worked on six shows in his first three months, gaining practical experience in sound setups and stage operations.",
        footerName: "Vishal Shah",
        footerDetails: "Batch 02 · Pro Audio",
    },
    {
        id: 4,
        batch: "HANDS-ON FROM THE START",
        name: "Vishal Shah",
        role: "LIVE SHOWS IN 3 MONTHS",
        image: "/images/student-stories/vishal.png",
        heading: "From the classroom to a live production.",
        description:
            "Vishal worked on six shows in his first three months, gaining practical experience in sound setups and stage operations.",
        footerName: "Vishal Shah",
        footerDetails: "Batch 02 · Pro Audio",
    },
];

function StudentStories() {
    const sliderRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const getCards = () => {
        if (!sliderRef.current) return [];

        return Array.from(
            sliderRef.current.querySelectorAll(".student-story-card")
        );
    };

    // Scroll to a specific story when a dot is clicked.
    const scrollToStory = (index) => {
        const slider = sliderRef.current;
        const cards = getCards();

        if (!slider || !cards[index]) return;
        if (window.innerWidth <= 600) return;

        const targetLeft =
            cards[index].offsetLeft - cards[0].offsetLeft;

        slider.scrollTo({
            left: targetLeft,
            behavior: "smooth",
        });

        setActiveIndex(index);
    };

    // Previous and next buttons.
    const scrollStories = (direction) => {
        const cards = getCards();

        if (!cards.length) return;

        const nextIndex = Math.max(
            0,
            Math.min(
                cards.length - 1,
                activeIndex + direction
            )
        );

        scrollToStory(nextIndex);
    };

    // Keep the active dot synchronized with manual scrolling.
    const handleSliderScroll = () => {
        if (window.innerWidth <= 600) return;

        const slider = sliderRef.current;
        const cards = getCards();

        if (!slider || !cards.length) return;

        let closestIndex = 0;
        let closestDistance = Infinity;

        cards.forEach((card, index) => {
            const cardPosition =
                card.offsetLeft - cards[0].offsetLeft;

            const distance = Math.abs(
                cardPosition - slider.scrollLeft
            );

            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        setActiveIndex(closestIndex);
    };

    return (
        <section className="student-stories-section">
            <div className="student-stories-container">

                {/* SECTION HEADER */}
                <div className="student-stories-header">
                    <span className="student-stories-label">
                        STUDENT STORIES
                    </span>

                    <h2 className="student-stories-title">
                        Real people. Real shows.
                        <br />
                        Real beginnings.
                    </h2>

                    <p className="student-stories-description">
                        A glimpse into life on the other side of the stage.
                    </p>
                </div>

                {/* STORIES CAROUSEL */}
                <div className="student-stories-carousel">
                    <div
                        className="student-stories-grid"
                        ref={sliderRef}
                        onScroll={handleSliderScroll}
                    >
                        {studentStories.map((student) => (
                            <article
                                className="student-story-card"
                                key={student.id}
                            >
                                {/* STUDENT PROFILE */}
                                <div className="student-story-top">
                                    <div className="student-story-profile">
                                        <span className="student-story-batch">
                                            {student.batch}
                                        </span>

                                        {student.statistic ? (
                                            <div className="student-story-statistic">
                                                {student.statistic}
                                                <span>.</span>
                                            </div>
                                        ) : (
                                            <h3>{student.name}</h3>
                                        )}

                                        <p className="student-story-role">
                                            {student.role}
                                        </p>
                                    </div>

                                    <img
                                        className="student-story-image"
                                        src={student.image}
                                        alt={student.name}
                                        loading="lazy"
                                    />
                                </div>

                                {/* GREEN ACCENT */}
                                <div className="student-story-accent" />

                                {/* STORY CONTENT */}
                                <div className="student-story-body">
                                    <h4>{student.heading}</h4>
                                    <p>{student.description}</p>
                                </div>

                                {/* STORY FOOTER */}
                                <div className="student-story-footer">
                                    <strong>{student.footerName}</strong>
                                    <span>{student.footerDetails}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* DOT NAVIGATION — DESKTOP ONLY */}
                {studentStories.length > 3 && (
                    <div className="student-stories-controls">
                        <div className="student-stories-dots">
                            {studentStories.map((student, index) => (
                                <button
                                    key={student.id}
                                    type="button"
                                    className={
                                        index === activeIndex
                                            ? "student-stories-dot active"
                                            : "student-stories-dot"
                                    }
                                    aria-label={`Go to story ${index + 1}`}
                                    onClick={() => scrollToStory(index)}
                                />
                            ))}
                        </div>
                    </div>
                )}
                        

            </div>
        </section>
    );
}

export default StudentStories;

import { useState } from "react";
import "./BulletinBoard.css";

const notices = [
    {
        id: 1,
        type: "important",
        date: "18 Aug 2026",
        title: "Studio Rooms Closed for Acoustic Upgrade",
        description:
            "Practice studios A3–A7 will be closed 20–22 Aug for professional soundproofing calibration. Please direct your practice sessions to studios B1–B4.",
        icon: "mic",
    },
    {
        id: 2,
        type: "general",
        date: "10 Aug 2026",
        title: "New Instruments in the Lending Library",
        description:
            "New polyphonic analog synthesizers and MIDI controller rigs have arrived at the inventory desk and are now ready for student checkouts.",
        icon: "bell",
    },
];

function BulletinBoard() {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredNotices =
        activeFilter === "all"
            ? notices
            : notices.filter(
                  (notice) => notice.type === activeFilter
              );

    return (
        <section className="bulletin-board">

            {/* =================================================
                INTRO SECTION
            ================================================= */}

            <div className="bulletin-intro">

                <div className="bulletin-intro-container">

                    <div className="bulletin-intro-content">

                        <div className="bulletin-eyebrow">
                            COMMUNITY &amp; ACADEMICS
                        </div>

                        <h2>
                            KAAL BULLETIN BOARD
                        </h2>

                        <p>
                            Your centralized pinboard for practice
                            conservatory schedules, gear lending updates,
                            masterclass announcements, and acoustic lab
                            upgrade schedules.
                        </p>

                    </div>


                    <div className="bulletin-board-image">

                        <img
                            src="/images/bulletin-board.png"
                            alt="Kaal Bulletin Board"
                        />

                    </div>

                </div>

            </div>


            {/* =================================================
                NOTICE SECTION
            ================================================= */}

            <div className="bulletin-notices">

                <div className="bulletin-notices-container">

                    {/* =================================================
                        FILTER BUTTONS
                    ================================================= */}

                    <div className="bulletin-filters">

                        {/* ALL NOTICE */}

                        <button
                            type="button"
                            className={
                                activeFilter === "all"
                                    ? "bulletin-filter active"
                                    : "bulletin-filter"
                            }
                            onClick={() =>
                                setActiveFilter("all")
                            }
                        >
                            <span
                                className="filter-svg filter-all"
                                aria-hidden="true"
                            ></span>

                            <span>
                                All Notice
                            </span>
                        </button>


                        {/* IMPORTANT */}

                        <button
                            type="button"
                            className={
                                activeFilter === "important"
                                    ? "bulletin-filter active"
                                    : "bulletin-filter"
                            }
                            onClick={() =>
                                setActiveFilter("important")
                            }
                        >
                            <span
                                className="filter-svg filter-mic"
                                aria-hidden="true"
                            ></span>

                            <span>
                                Important
                            </span>
                        </button>


                        {/* GENERAL */}

                        <button
                            type="button"
                            className={
                                activeFilter === "general"
                                    ? "bulletin-filter active"
                                    : "bulletin-filter"
                            }
                            onClick={() =>
                                setActiveFilter("general")
                            }
                        >
                            <span
                                className="filter-svg filter-bell"
                                aria-hidden="true"
                            ></span>

                            <span>
                                General
                            </span>
                        </button>

                    </div>


                    {/* =================================================
                        NOTICE CARDS
                    ================================================= */}

                    <div className="bulletin-notice-grid">

                        {filteredNotices.map((notice) => (

                            <article
                                key={notice.id}
                                className={`bulletin-notice bulletin-${notice.type}`}
                            >

                                {/* TOP */}

                                <div className="notice-top">

                                    <span className="notice-label">
                                        {notice.type === "important"
                                            ? "IMPORTANT"
                                            : "GENERAL"}
                                    </span>

                                    <span className="notice-date">
                                        {notice.date}
                                    </span>

                                </div>


                                {/* CONTENT */}

                                <div className="notice-content">

                                    <div className="notice-icon">

                                        <span
                                            className={`notice-svg-icon notice-icon-${notice.icon}`}
                                            aria-hidden="true"
                                        ></span>

                                    </div>


                                    <div className="notice-text">

                                        <h3>
                                            {notice.title}
                                        </h3>

                                        <p>
                                            {notice.description}
                                        </p>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}

export default BulletinBoard;

import { Link } from "react-router-dom";
import "./AlumniForum.css";

const discussions = [
    {
        category: "AUDIO",
        title: "Point source or line array?",
        description: "Compare system choices for different shows.",
        slug: "point-source-or-line-array",
    },
    {
        category: "LIGHT",
        title: "Busking or timecode?",
        description: "Discuss flexibility, timing, and show control.",
        slug: "busking-or-timecode",
    },
    {
        category: "AUDIO",
        title: "In-ear monitors or wedges?",
        description: "Talk through your monitoring preferences.",
        slug: "in-ear-monitors-or-wedges",
    },
    {
        category: "WORKSHOP",
        title: "What did you take from MADRIX?",
        description: "Share your workshop takeaways.",
        slug: "madrix-workshop-takeaways",
    },
];

function DiscussionIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M5 4.5h14v12H13l-4 3v-3H5z" />
            <path d="M8.5 9h7M8.5 12h5" />
        </svg>
    );
}

function AlumniForum() {
    return (
        <section className="alumni-forum-section">
            <div className="alumni-forum-container">
                {/* LEFT CONTENT */}
                <div className="alumni-forum-intro">
                    <p className="alumni-forum-eyebrow">
                        DISCUSSION FORUM
                    </p>

                    <h2 className="alumni-forum-title">
                        Good questions.
                        <br />
                        Better
                        <br />
                        conversations.
                    </h2>

                    <p className="alumni-forum-description">
                        Compare approaches, share what worked, and learn
                        <br className="alumni-forum-desktop-break" />
                        from another perspective.
                    </p>

                    <Link
                        to="/alumni/forum"
                        className="alumni-forum-all-link"
                    >
                        View all discussions <span>↗</span>
                    </Link>
                </div>

                {/* RIGHT DISCUSSION LIST */}
                <div className="alumni-forum-list">
                    {discussions.map((discussion) => (
                        <Link
                            to={`/alumni/forum/${discussion.slug}`}
                            className="alumni-forum-item"
                            key={discussion.slug}
                        >
                            <span className="alumni-forum-icon">
                                <DiscussionIcon />
                            </span>

                            <span className="alumni-forum-item-content">
                                <span className="alumni-forum-category">
                                    {discussion.category}
                                </span>

                                <span className="alumni-forum-item-title">
                                    {discussion.title}
                                </span>

                                <span className="alumni-forum-item-description">
                                    {discussion.description}
                                </span>
                            </span>

                            <span
                                className="alumni-forum-item-arrow"
                                aria-hidden="true"
                            >
                                ↗
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default AlumniForum;

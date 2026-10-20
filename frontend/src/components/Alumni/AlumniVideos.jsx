
import { useRef } from "react";
import { alumniVideosData } from "../../data/alumniVideosData";
import "./AlumniVideos.css";

function getYouTubeThumbnail(videoUrl) {
    const match = videoUrl.match(
        /(?:shorts\/|watch\?v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]+)/
    );

    return match
        ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
        : "";
}

function DiscussionPlayIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            width="30"
            height="30"
            aria-hidden="true"
        >
            <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
    );
}

function AlumniVideos() {
    const sliderRef = useRef(null);

    const scrollVideos = (direction) => {
        if (!sliderRef.current) return;

        sliderRef.current.scrollBy({
            left: direction * sliderRef.current.clientWidth * 0.7,
            behavior: "smooth",
        });
    };

    return (
        <section className="alumni-videos-section">
            <div className="alumni-videos-container">
                {/* SECTION HEADER */}
                <div className="alumni-videos-header">
                    <div className="alumni-videos-heading">
                        <p className="alumni-videos-eyebrow">
                            STUDENTS IN ACTION
                        </p>

                        <h2>
                            Small moments.
                            <br />
                            Big beginnings.
                        </h2>

                        <p className="alumni-videos-description">
                            A closer look at life behind the show.
                        </p>
                    </div>

                    {/* SLIDER CONTROLS */}
                    <div className="alumni-videos-controls">
                        <button
                            type="button"
                            onClick={() => scrollVideos(-1)}
                            aria-label="Previous videos"
                            className="alumni-videos-arrow"
                        >
                            ←
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollVideos(1)}
                            aria-label="Next videos"
                            className="alumni-videos-arrow"
                        >
                            →
                        </button>
                    </div>
                </div>

                {/* VIDEO SLIDER */}
                <div
                    className="alumni-videos-slider"
                    ref={sliderRef}
                >
                    {alumniVideosData.map((video) => (
                        <article
                            className="alumni-video-card"
                            key={video.id}
                        >
                            {/* YOUTUBE SHORTS PREVIEW */}
                            <a
                                className="alumni-video-thumbnail"
                                href={video.videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Watch ${video.title} on YouTube`}
                            >
                                <img
                                    src={getYouTubeThumbnail(video.videoUrl)}
                                    alt={video.title}
                                    loading="lazy"
                                    onError={(event) => {
                                        event.currentTarget.style.display =
                                            "none";
                                    }}
                                />

                                <span className="alumni-video-shorts">
                                    <span className="alumni-video-shorts-icon">
                                        ▶
                                    </span>
                                    SHORTS
                                </span>

                                <span className="alumni-video-play">
                                    <DiscussionPlayIcon />
                                </span>
                            </a>

                            {/* VIDEO DETAILS */}
                            <div className="alumni-video-meta">
                                <div className="alumni-video-meta-content">
                                    <span className="alumni-video-category">
                                        {video.category}
                                    </span>

                                    <h3>{video.title}</h3>

                                    {video.subtitle && (
                                        <p className="alumni-video-subtitle">
                                            {video.subtitle}
                                        </p>
                                    )}

                                    <div className="alumni-video-stats">
                                        <span>{video.views}</span>
                                        <span>·</span>
                                        <span>{video.channelName}</span>
                                    </div>
                                </div>

                                <a
                                    className="alumni-video-open-link"
                                    href={video.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Open ${video.title}`}
                                >
                                    ↗
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default AlumniVideos;

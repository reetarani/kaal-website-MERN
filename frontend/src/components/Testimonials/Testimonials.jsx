import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

import "./Testimonials.css";


const testimonials = [
    {
        id: 1,
        videoId: "f7NgandiPis",
        title:
            "How This Course Changed My Career – A Student's Journey from Mumbai",
        views: "1.2M views",
        username: "@arjun_sharma",
    },
    {
        id: 2,
        videoId: "wr40qcODn6M",
        title:
            "EQ Hacks Every Live Lighting Tech Needs to Master",
        views: "180K views",
        username: "@kaal_academy",
    },
    {
        id: 3,
        videoId: "IAGtArH9WrQ",
        title:
            "Avoiding the Top 3 Audio Phase Cancellation Pitfalls",
        views: "95K views",
        username: "@kaal_academy",
    },
    {
        id: 4,
        videoId: "qW3dh331DFo",
        title:
            "Unboxing and Monitoring Your Live Production Setup",
        views: "310K views",
        username: "@kaal_academy",
    },
    {
        id: 5,
        videoId: "IAGtArH9WrQ",
        title:
            "Inside the Kaal Academy Experience",
        views: "210K views",
        username: "@kaal_academy",
    },
    {
        id: 6,
        videoId: "f7NgandiPis",
        title:
            "How This Course Changed My Career – A Student's Journey from Mumbai",
        views: "1.2M views",
        username: "@arjun_sharma",
    },
];


const getYoutubeUrl = (videoId) => {
    return `https://www.youtube.com/shorts/${videoId}`;
};


const handleShare = async (videoId, title) => {

    const youtubeUrl = getYoutubeUrl(videoId);

    if (navigator.share) {
        try {
            await navigator.share({
                title,
                url: youtubeUrl,
            });
        } catch (error) {
            console.log("Share cancelled");
        }

        return;
    }

    try {
        await navigator.clipboard.writeText(youtubeUrl);

        alert("YouTube link copied!");
    } catch (error) {
        window.prompt(
            "Copy this YouTube link:",
            youtubeUrl
        );
    }
};


const handleWatchOnYoutube = (videoId) => {

    const youtubeUrl = getYoutubeUrl(videoId);

    window.open(
        youtubeUrl,
        "_blank",
        "noopener,noreferrer"
    );
};


function Testimonials() {

    return (
        <section
            className="testimonials-section"
            id="testimonials"
        >

            <div className="testimonials-container">

                {/* =================================================
                    HEADING
                ================================================= */}

                <div className="testimonials-heading">

                    <span className="testimonials-eyebrow">
                        Testimonials
                    </span>

                    <h2>
                        Real stories
                    </h2>

                </div>


                {/* =================================================
                    SLIDER WINDOW
                    This controls the visible swipe area.
                ================================================= */}

                <div className="testimonials-slider-window">

                    <Swiper
                        modules={[FreeMode]}
                        className="testimonials-swiper"

                        slidesPerView="auto"

                        spaceBetween={20}

                        freeMode={{
                            enabled: true,
                            momentum: true,
                        }}

                        grabCursor={true}
                    >

                        {testimonials.map((item) => (

                            <SwiperSlide
                                key={item.id}
                                className="testimonial-slide"
                            >

                                <article className="testimonial-card">

                                    {/* =================================
                                        VIDEO CARD
                                    ================================= */}

                                    <div className="testimonial-video">

                                        <img
                                            src={`https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`}
                                            alt={item.title}
                                            className="testimonial-thumbnail"
                                        />


                                        {/* SHORTS BADGE */}

                                        <span className="testimonial-shorts-badge">

                                            <span className="shorts-icon">
                                                ▶
                                            </span>

                                            SHORTS

                                        </span>


                                        {/* PLAY BUTTON */}

                                        <button
                                            type="button"
                                            className="testimonial-play"
                                            aria-label={`Play ${item.title}`}
                                        >
                                            <span>
                                                ▶
                                            </span>
                                        </button>


                                        {/* =================================
                                            HOVER CONTROLS
                                        ================================= */}

                                        <div className="testimonial-hover-controls">

                                            {/* SHARE */}

                                            <button
                                                type="button"
                                                className="testimonial-control"
                                                aria-label="Share video"
                                                onClick={(event) => {

                                                    event.preventDefault();
                                                    event.stopPropagation();

                                                    handleShare(
                                                        item.videoId,
                                                        item.title
                                                    );

                                                }}
                                            >

                                                <span className="control-icon">
                                                    ↗
                                                </span>

                                            </button>


                                            {/* WATCH */}

                                            <button
                                                type="button"
                                                className="testimonial-control"
                                                aria-label="Watch on YouTube"
                                                onClick={(event) => {

                                                    event.preventDefault();
                                                    event.stopPropagation();

                                                    handleWatchOnYoutube(
                                                        item.videoId
                                                    );

                                                }}
                                            >

                                                <span className="clock-icon">
                                                    ◷
                                                </span>

                                            </button>


                                            {/* YOUTUBE */}

                                            <a
                                                href={getYoutubeUrl(item.videoId)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="testimonial-watch-youtube"
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                }}
                                            >

                                                <span>
                                                    Watch on
                                                </span>

                                                <span className="youtube-play-small">
                                                    ▶
                                                </span>

                                                <strong>
                                                    YouTube
                                                </strong>

                                            </a>

                                        </div>

                                    </div>


                                    {/* =================================
                                        DETAILS
                                    ================================= */}

                                    <div className="testimonial-details">

                                        <div className="testimonial-avatar">
                                            KA
                                        </div>


                                        <div className="testimonial-meta">

                                            <h3>
                                                {item.title}
                                            </h3>

                                            <p>
                                                {item.views}

                                                <span>
                                                    •
                                                </span>

                                                {item.username}
                                            </p>

                                        </div>

                                    </div>

                                </article>

                            </SwiperSlide>

                        ))}

                    </Swiper>

                </div>

            </div>

        </section>
    );
}


export default Testimonials;
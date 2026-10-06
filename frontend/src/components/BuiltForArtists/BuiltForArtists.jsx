import "./BuiltForArtists.css";

const pillars = [
    {
        id: "01",
        title: "LEARN FROM THE BEST IN THE COUNTRY",
        description:
            "Train with sound engineers and lighting designers who actively work in top shows, studios and festivals.",
        image: "/images/built-best.png",
        layout: "horizontal-left",
    },
    {
        id: "02",
        title: "ACCESS TO HIGH-END GEAR",
        description:
            "Which most students never get to use, preparing you directly for elite-level professional environments.",
        image: "/images/built-gear.png",
        layout: "vertical",
    },
    {
        id: "03",
        title: "INTERNSHIP OPPORTUNITY AND INDUSTRY EXPOSURE",
        description:
            "Our network connects you to top festivals, touring crews, production houses and rental companies across the world.",
        image: "/images/built-internship.png",
        layout: "vertical",
    },
    {
        id: "04",
        title: "TRAIN AT THE HEART OF BENGALURU",
        description:
            "Immerse yourself in India's technology and live-event hub with robust, hands-on masterclasses.",
        image: "/images/built-bengaluru.png",
        layout: "horizontal-right",
    },
];

function BuiltForArtists() {
    return (
        <section className="built-artists-section">

            <div className="built-artists-container">

                {/* HEADER */}

                <div className="built-artists-header">

                    <div className="built-artists-eyebrow">
                        <span className="built-artists-dot"></span>

                        <span>
                            FOUR PILLARS. ONE CREATIVE JOURNEY.
                        </span>
                    </div>

                    <h2>
                        BUILT FOR ARTISTS
                    </h2>

                    <div className="built-artists-line"></div>

                </div>


                {/* PILLARS */}

                <div className="built-artists-grid">

                    {pillars.map((pillar) => (

                        <article
                            key={pillar.id}
                            className={`artist-pillar ${pillar.layout}`}
                        >

                            {/* IMAGE */}

                            <div className="artist-pillar-image">

                                <img
                                    src={pillar.image}
                                    alt={pillar.title}
                                />

                            </div>


                            {/* CONTENT */}

                            <div className="artist-pillar-content">

                                <span className="artist-pillar-number">
                                    {pillar.id}
                                </span>

                                <div className="artist-pillar-text">

                                    <h3>
                                        {pillar.title}
                                    </h3>

                                    <p>
                                        {pillar.description}
                                    </p>

                                </div>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default BuiltForArtists;
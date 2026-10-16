
import { useEffect, useRef } from "react";
import "./IndustryPartners.css";

const partnerLogos = [
    {
        id: 1,
        name: "Firstake Productions",
        src: "/images/placements/partners/ft.png",
    },
    {
        id: 2,
        name: "Pro Sound",
        src: "/images/placements/partners/pro-sound.png",
    },
    {
        id: 3,
        name: "Chawla Movies",
        src: "/images/placements/partners/chawla.png",
    },
    {
        id: 4,
        name: "Audio Planet",
        src: "/images/placements/partners/audio-planet.png",
    },
    {
        id: 5,
        name: "Ashoka",
        src: "/images/placements/partners/ashoka.png",
    },
    {
        id: 6,
        name: "Stylus",
        src: "/images/placements/partners/stylus.png",
    },
    {
        id: 7,
        name: "Lloyds",
        src: "/images/placements/partners/Lloyds.png",
    },
    {
        id: 8,
        name: "Asset",
        src: "/images/placements/partners/Asset.png",
    },
];

function IndustryPartners() {
    const sliderRef = useRef(null);
    const pausedRef = useRef(false);

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider) return;

        let frameId;
        let previousTime = 0;
        const speed = 35;

        const animate = (time) => {
            if (!previousTime) previousTime = time;

            const delta = Math.min((time - previousTime) / 1000, 0.05);
            previousTime = time;

            if (!pausedRef.current) {
                const maxScroll =
                    slider.scrollWidth - slider.clientWidth;

                if (maxScroll > 0) {
                    slider.scrollLeft += speed * delta;

                    if (slider.scrollLeft >= maxScroll - 1) {
                        slider.scrollLeft = 0;
                    }
                }
            }

            frameId = requestAnimationFrame(animate);
        };

        frameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <section className="industry-partners">
            <div className="industry-partners-container">
                <h2 className="industry-partners-title">
                    OUR INDUSTRY PARTNERS
                </h2>

                <div
                    ref={sliderRef}
                    className="industry-partners-slider"
                    aria-label="Industry partners"
                    tabIndex={0}
                    onMouseEnter={() => {
                        pausedRef.current = true;
                    }}
                    onMouseLeave={() => {
                        pausedRef.current = false;
                    }}
                    onTouchStart={() => {
                        pausedRef.current = true;
                    }}
                    onTouchEnd={() => {
                        pausedRef.current = false;
                    }}
                    onFocus={() => {
                        pausedRef.current = true;
                    }}
                    onBlur={() => {
                        pausedRef.current = false;
                    }}
                >
                    <div className="industry-partners-track">
                        {partnerLogos.map((partner) => (
                            <article
                                className="industry-partner-card"
                                key={partner.id}
                            >
                                <img
                                    src={partner.src}
                                    alt={partner.name}
                                    loading="lazy"
                                />
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default IndustryPartners;

import { useEffect, useRef, useState } from "react";
import "./IndustryStats.css";

function Counter({ end, suffix = "", duration = 1800 }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
        const element = counterRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.4,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!started) return;

        let startTime = null;

        const animate = (currentTime) => {
            if (!startTime) {
                startTime = currentTime;
            }

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Smooth ease-out animation
            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                easedProgress * end
            );

            setCount(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        requestAnimationFrame(animate);
    }, [started, end, duration]);

    return (
        <span ref={counterRef}>
            {count.toLocaleString("en-IN")}
            {suffix}
        </span>
    );
}


function IndustryStats() {
    const stats = [
        {
            value: 44,
            suffix: "%",
            description: (
                <>
                    GROWTH IN INDIA'S LIVE EVENTS
                    <br />
                    SEGMENT IN 2025, THE FASTEST
                    <br />
                    GROWING PART OF MEDIA & ENTERTAINMENT
                </>
            ),
        },
        {
            value: 34000,
            suffix: "+",
            description: (
                <>
                    LIVE CONCERTS AND
                    <br />
                    SHOWS STAGED ACROSS
                    <br />
                    INDIA IN 2025
                </>
            ),
        },
        {
            value: 2,
            suffix: "X",
            description: (
                <>
                    JOBS THE ORGANISED EVENTS
                    <br />
                    INDUSTRY EXPECTS TO ADD
                    <br />
                    BY 2030
                </>
            ),
        },
    ];

    return (
        <section className="industry-stats-section">

            <div className="industry-stats-card">

                <div className="industry-stats-heading">
                    INDIA’S FASTEST-GROWING ENTERTAINMENT SEGMENT
                </div>

                <div className="industry-stats-grid">

                    {stats.map((stat, index) => (
                        <div
                            className={`industry-stat ${
                                index !== stats.length - 1
                                    ? "industry-stat-divider"
                                    : ""
                            }`}
                            key={index}
                        >

                            <div className="industry-stat-value">
                                <Counter
                                    end={stat.value}
                                    suffix={stat.suffix}
                                    duration={1800}
                                />
                            </div>

                            <div className="industry-stat-line"></div>

                            <div className="industry-stat-description">
                                {stat.description}
                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default IndustryStats;
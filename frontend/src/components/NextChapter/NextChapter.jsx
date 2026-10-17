
import "./NextChapter.css";

function NextChapter() {
    return (
        <section className="next-chapter">
            <div className="next-chapter-container">
                <div className="next-chapter-content">
                    <p className="next-chapter-eyebrow">
                        YOUR NEXT CHAPTER
                    </p>

                    <h2>
                        See yourself
                        <br />
                        in the next batch?
                    </h2>

                    <p className="next-chapter-description">
                        Let’s talk about your path in Sound, Light &amp; AV.
                    </p>
                </div>

                <div className="next-chapter-actions">
                    <a
                        href="/contact"
                        className="next-chapter-button"
                    >
                        <span>Talk to admissions</span>
                        <span aria-hidden="true">↗</span>
                    </a>

                    <a
                        href="/courses"
                        className="next-chapter-link"
                    >
                        Explore the courses <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default NextChapter;

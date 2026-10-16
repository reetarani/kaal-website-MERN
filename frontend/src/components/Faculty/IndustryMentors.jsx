
import "./IndustryMentors.css";

const industryMentors = [
    {
        id: 1,
        name: "Siddharth Jhunjhunwala",
        role: "Founder & CEO",
        company: "Cresurge Private Limited",
        image: "/images/faculty/siddharth.png",
    },
    {
        id: 2,
        name: "Jagadeesha Nagaraju",
        role: "Director",
        company: "Cresurge Private Limited",
        image: "/images/faculty/jagadeesha.png",
    },
    {
        id: 3,
        name: "Rajiv Jariwala",
        role: "Co-founder & Director",
        company: "Pro Sound",
        image: "/images/faculty/rajiv.png",
    },
    {
        id: 4,
        name: "Jiten Jariwala",
        role: "Co-founder & Director",
        company: "Pro Sound",
        image: "/images/faculty/jiten.png",
    },
];

function IndustryMentors() {
    return (
        <section className="industry-mentors">
            <div className="industry-mentors-container">
                <header className="industry-mentors-header">
                    <div className="industry-mentors-heading">
                        <p className="industry-mentors-label">
                            INDUSTRY MENTORS
                        </p>

                        <h2>
                            A wider perspective.
                            <br />
                            A stronger foundation.
                        </h2>
                    </div>

                    <p className="industry-mentors-intro">
                        Industry leaders help shape KAAL’s program direction
                        and standards.
                    </p>
                </header>

                <div className="industry-mentors-grid">
                    {industryMentors.map((mentor) => (
                        <article
                            className="industry-mentor-card"
                            key={mentor.id}
                        >
                            <div className="industry-mentor-image-wrap">
                                <img
                                    src={mentor.image}
                                    alt={mentor.name}
                                    className="industry-mentor-image"
                                    loading="lazy"
                                />
                            </div>

                            <h3 className="industry-mentor-name">
                                {mentor.name}
                            </h3>

                            <p className="industry-mentor-role">
                                {mentor.role}
                            </p>

                            <p className="industry-mentor-company">
                                {mentor.company}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default IndustryMentors;

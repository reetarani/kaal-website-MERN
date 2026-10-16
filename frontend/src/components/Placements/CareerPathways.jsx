
import "./CareerPathways.css";

const careerPaths = [
    {
        id: 1,
        category: "CAREERS IN LIGHT",
        number: "01",
        title: "Set the mood.\nOwn the atmosphere.",
        description: "Shape the way every moment feels.",
        image: "/images/placements/career-light.png",
        icon: "✳",
        iconClass: "light",
        roles: [
            "Light Designer",
            "Light Programmer",
            "Light Operator",
        ],
    },
    {
        id: 2,
        category: "CAREERS IN AUDIO",
        number: "02",
        title: "Make every\nnote matter.",
        description: "Bring clarity and power to every performance.",
        image: "/images/placements/career-audio.png",
        icon: "≋",
        iconClass: "audio",
        roles: [
            "Systems Engineer",
            "FOH Engineer",
            "Monitor Engineer",
        ],
    },
    {
        id: 3,
        category: "CAREERS IN VISUAL",
        number: "03",
        title: "Turn a show\ninto a spectacle.",
        description: "Visuals that move an audience.",
        image: "/images/placements/career-visual.png",
        icon: "✣",
        iconClass: "visual",
        roles: [
            "Visual Jockey / VJ",
            "Media Server Operator",
            "LED Wall System Engineer",
        ],
    },
];

function CareerPathways() {
    return (
        <section
            className="placement-careers"
            id="career-pathways"
        >
            <div className="placement-careers-container">

                <div className="placement-careers-intro">

                    <div className="placement-careers-copy">
                        <span className="placement-careers-eyebrow">
                            FIND YOUR PLACE IN THE INDUSTRY
                        </span>

                        <h2>
                            One stage.
                            <br />
                            So many possibilities.
                        </h2>
                    </div>

                    <p className="placement-careers-description">
                        Build the technical skills to bring a live
                        experience to life, from the first setup to
                        the final encore.
                    </p>

                </div>

                <div className="placement-career-grid">

                    {careerPaths.map((career) => (
                        <article
                            className="placement-career-card"
                            key={career.id}
                        >

                            <div
                                className={`placement-career-top ${career.iconClass}`}
                                style={{
                                    backgroundImage: `
                                        linear-gradient(
                                            90deg,
                                            rgba(9, 15, 27, 0.90),
                                            rgba(9, 15, 27, 0.58)
                                        ),
                                        url("${career.image}")
                                    `,
                                }}
                            >

                                <div className="placement-career-card-header">

                                    <span className="placement-career-icon">
                                        {career.icon}
                                    </span>

                                    <span className="placement-career-number">
                                        {career.number}
                                    </span>

                                </div>

                                <span className="placement-career-category">
                                    {career.category}
                                </span>

                                <h3>
                                    {career.title.split("\n").map((line, index) => (
                                        <span key={`${career.id}-${index}`}>
                                            {line}
                                            {index === 0 && <br />}
                                        </span>
                                    ))}
                                </h3>

                                <p>{career.description}</p>

                            </div>

                            <div className="placement-career-roles">

                                <span className="placement-career-roles-label">
                                    YOUR FUTURE ROLES
                                </span>

                                <ul>
                                    {career.roles.map((role) => (
                                        <li key={role}>{role}</li>
                                    ))}
                                </ul>

                            </div>

                        </article>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default CareerPathways;

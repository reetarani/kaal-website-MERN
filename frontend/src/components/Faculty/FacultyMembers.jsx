
import "./FacultyMembers.css";

const facultyMembers = [
    {
        id: 1,
        name: "Abhinav",
        category: "AUDIO",
        department: "AUDIO FACULTY",
        image: "/images/faculty/abhinav.png",
        description:
            "Mix engineer for artists like Usha Uthup, David Guetta, & Armin van Buuren. Former faculty at SAE & Swarnabhoomi. Product specialist for JBL, EAW, and AKG.",
        tags: ["Mix engineering", "JBL · EAW · AKG"],
        theme: "audio",
    },
    {
        id: 2,
        name: "Anees",
        category: "AUDIO",
        department: "AUDIO FACULTY",
        image: "/images/faculty/anees.png",
        description:
            "Certified Audio Engineer & Trainer, former Chief Sound Engineer at Symbiosis International University. Experienced in live sound systems including JBL, L-Acoustics, d&b audiotechnik, Yamaha, and DiGiCo.",
        tags: ["Live sound", "Yamaha · DiGiCo"],
        theme: "audio",
    },
    {
        id: 3,
        name: "Sairam",
        category: "LIGHT",
        department: "LIGHTING FACULTY",
        image: "/images/faculty/sairam.png",
        description:
            "Touring Lighting engineer for Pineapple Express and Tarana. International acts – I Built The Sky and Marty Friedman. Worked with Artists including – Adnan Sami, Nikhil D'Souza, Raghu Dixit. Experienced in Avolites, GrandMA2 & MA3.",
        tags: ["Avolites", "grandMA2 · MA3"],
        theme: "light",
    },
    {
        id: 4,
        name: "Vaishak.B.M",
        category: "LIGHT",
        department: "LIGHTING FACULTY",
        image: "/images/faculty/vaishak.png",
        description:
            "A Lighting Designer with over 12 years of experience in the live event industry, spanning concerts, festivals, corporate productions, and weddings. Having executed 300+ live shows, with expertise in Avolites, grandMA2, grandMA3, and 3D lighting design workflows.",
        tags: ["Lighting design", "3D workflows"],
        theme: "light",
    },
];

function FacultyMembers() {
    return (
        <section className="faculty-members" id="faculty-members">
            <div className="faculty-members-container">
                <header className="faculty-members-header">
                    <div className="faculty-members-heading">
                        <p className="faculty-members-eyebrow">
                            YOUR FACULTY
                        </p>

                        <h2>
                            Real expertise.
                            <br />
                            Shared with you.
                        </h2>
                    </div>

                    <p className="faculty-members-intro">
                        Meet the people guiding your learning in audio and light.
                    </p>
                </header>

                <div className="faculty-members-grid">
                    {facultyMembers.map((member) => (
                        <article
                            className={`faculty-member-card theme-${member.theme}`}
                            key={member.id}
                        >
                            <div className="faculty-member-visual">
                                <span className="faculty-member-category">
                                    {member.category}
                                </span>

                                <div className="faculty-member-image-wrap">
                                    <img
                                        src={member.image}
                                        alt={`${member.name} - ${member.department}`}
                                        className="faculty-member-image"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            <div className="faculty-member-info">
                                <p className="faculty-member-department">
                                    {member.department}
                                </p>

                                <h3>{member.name}</h3>

                                <p className="faculty-member-description">
                                    {member.description}
                                </p>

                                <div className="faculty-member-tags">
                                    {member.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FacultyMembers;

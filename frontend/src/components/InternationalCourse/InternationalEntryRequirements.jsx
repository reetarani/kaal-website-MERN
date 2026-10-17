
import { useState } from "react";
import "./InternationalEntryRequirements.css";

const requirements = [
    {
        title: "Academic documents",
        content:
            "Have details of your Grade 12 or equivalent qualification ready. Admissions can confirm the certificates, transcripts, and any translations required for review.",
    },
    {
        title: "International application requirements",
        content:
            "Contact the admissions team to confirm the application documents, identity details, and any additional requirements applicable to your country and course.",
    },
    {
        title: "Language and prior experience",
        content:
            "Discuss your English language background and any previous experience relevant to your chosen programme with the admissions team.",
    },
];

function InternationalEntryRequirements() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section
            className="international-entry-requirements"
            id="entry-requirements"
        >
            <div className="international-entry-container">
                <header className="international-entry-header">
                    <h2>START WITH THE ESSENTIALS</h2>
                    <p>
                        Entry requirements.
                        <br />
                        A clearer first step.
                    </p>
                </header>

                <div className="international-entry-grid">
                    <article className="international-entry-eligibility-card">
                        <p className="international-entry-eyebrow">
                            ACADEMIC STARTING POINT
                        </p>

                        <h3>
                            Grade 12
                            <br />
                            or equivalent.
                        </h3>

                        <p className="international-entry-description">
                            Completion of Grade 12 (or equivalent) or a
                            University Entrance qualification is required.
                        </p>

                        <h4>Valid Passport</h4>
                        <p className="international-entry-description">
                            A copy of a valid passport must be provided.
                        </p>
                    </article>

                    <div className="international-entry-accordions">
                        {requirements.map((item, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <article
                                    className={
                                        isOpen
                                            ? "international-entry-accordion open"
                                            : "international-entry-accordion"
                                    }
                                    key={item.title}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() =>
                                            setOpenIndex(
                                                isOpen ? -1 : index
                                            )
                                        }
                                    >
                                        <span>{item.title}</span>
                                        <span aria-hidden="true">
                                            {isOpen ? "−" : "+"}
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="international-entry-accordion-content">
                                            <p>{item.content}</p>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InternationalEntryRequirements;

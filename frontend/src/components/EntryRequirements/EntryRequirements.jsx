import { useState } from "react";
import "./EntryRequirements.css";

/*
|--------------------------------------------------------------------------
| ENTRY REQUIREMENTS DATA
|--------------------------------------------------------------------------
| Temporary local data.
|
| Later this same structure can come from MongoDB/API.
|--------------------------------------------------------------------------
*/

const requirementsData = {
    domestic: {
        coreRequirements: [
            {
                id: "domestic-identification",
                title: "IDENTIFICATION",
                description:
                    "Government-issued photo ID required with the application.",
                order: 1,
                isActive: true,
            },

            {
                id: "domestic-academic-prerequisite",
                title: "ACADEMIC PREREQUISITE",
                description:
                    "Candidates must possess a minimum of a Grade 12 equivalent qualification.",
                order: 2,
                isActive: true,
            },

            {
                id: "domestic-age-discretion",
                title: "AGE & ACADEMY DISCRETION",
                description:
                    "Applicants must meet the minimum age requirement and satisfy the Academy's admission criteria.",
                order: 3,
                isActive: true,
            },
        ],

        guidance: [
            {
                id: "domestic-special-admission",
                title: "SPECIAL ADMISSION",
                order: 1,
                isActive: true,

                content: {
                    blocks: [
                        {
                            type: "paragraph",
                            text:
                                "Domestic applicants aged 18 years or older who lack standard academic prerequisites may still qualify if their relevant skills or work experience demonstrate a strong likelihood of success. This is granted at the discretion of the Academy, and applicants may be required to successfully complete a foundation test.",
                        },
                    ],
                },
            },

            {
                id: "domestic-selection-process",
                title: "SELECTION PROCESS",
                order: 2,
                isActive: true,

                content: {
                    blocks: [
                        {
                            type: "paragraph",
                            text:
                                "When applicant volume exceeds available capacity, a structured selection process is implemented. Qualified applicants who meet entry criteria will be invited to submit a portfolio and participate in an interview to determine overall suitability and appropriate program placement level, utilizing the following criteria:",
                        },

                        {
                            type: "bullets",
                            items: [
                                {
                                    text:
                                        "A portfolio of work reflecting the applicant's current achievement level",
                                },

                                {
                                    text:
                                        "A formal interview",
                                },

                                {
                                    text:
                                        "A curriculum vitae",
                                    suffix: " (optional)",
                                    italicSuffix: true,
                                },
                            ],
                        },

                        {
                            type: "paragraph",
                            text:
                                "All admissions are subject to the final discretion of the Academy.",
                        },
                    ],
                },
            },

            {
                id: "domestic-student-support",
                title: "STUDENT SUPPORT",
                order: 3,
                isActive: true,

                content: {
                    blocks: [
                        {
                            type: "paragraph",
                            text:
                                "Comprehensive tutorial and academic support is provided to help all students successfully navigate the academic and technical demands of the program, with targeted assistance available for those entering with the baseline Grade 12 qualification.",
                        },
                    ],
                },
            },
        ],
    },

    international: {
        coreRequirements: [
            {
                id: "international-identification",
                title: "IDENTIFICATION",
                description:
                    "A copy of a valid passport must be provided.",
                order: 1,
                isActive: true,
            },

            {
                id: "international-academic-prerequisite",
                title: "ACADEMIC PREREQUISITE",
                description:
                    "Completion of Grade 12 (or equivalent) or a University Entrance qualification is required.",
                order: 2,
                isActive: true,
            },

            {
                id: "international-age-requirement",
                title: "AGE REQUIREMENT",
                description:
                    "International applicants must be at least 18 years of age at the time of application.",
                order: 3,
                isActive: true,
            },
        ],

        guidance: [
            {
                id: "english-language-requirements",
                title: "ENGLISH LANGUAGE REQUIREMENTS",
                order: 1,
                isActive: true,

                content: {
                    blocks: [
                        {
                            type: "paragraph",
                            text:
                                "Non-native English speakers must submit additional evidence of language proficiency by fulfilling one of the following criteria:",
                        },

                        {
                            type: "bullets",
                            items: [
                                {
                                    boldText: "IELTS (Academic Test):",
                                    text: " Minimum overall band score of 6 or higher.",
                                },
                                {
                                    boldText: "TOEFL:",
                                    text: " Score of 550 or higher (paper-based test) or 60 or higher (internet-based test).",
                                },
                            ],
                        },
                    ],
                },
            },

            {
                id: "international-selection-process",
                title: "SELECTION PROCESS",
                order: 2,
                isActive: true,

                content: {
                    blocks: [
                        {
                            type: "paragraph",
                            text:
                                "A structured selection process is implemented. Qualified applicants who meet entry standards will be invited to submit a portfolio and participate in an interview to determine overall suitability and appropriate program placement level, utilizing the following criteria:",
                        },

                        {
                            type: "bullets",
                            items: [
                                {
                                    text:
                                        "A portfolio of work reflecting the applicant's achievement level",
                                },

                                {
                                    text:
                                        "A formal interview",
                                },

                                {
                                    text:
                                        "A curriculum vitae",
                                    suffix: " (optional)",
                                    italicSuffix: true,
                                },
                            ],
                        },

                        {
                            type: "paragraph",
                            text:
                                "All admissions are subject to the final discretion of the Academy.",
                        },
                    ],
                },
            },
            {
                id: "domestic-student-support",
                title: "STUDENT SUPPORT",
                order: 3,
                isActive: true,

                content: {
                    blocks: [
                        {
                            type: "paragraph",
                            text:
                                "Comprehensive tutorial and academic support is provided to help all students successfully navigate the academic and technical demands of the program, with targeted assistance available for those entering with the baseline Grade 12 qualification.",
                        },
                    ],
                },
            },
        ],
    },
};


function GuidanceContent({ content }) {
    if (!content) {
        return null;
    }

    /*
    |--------------------------------------------------------------------------
    | BACKWARD COMPATIBILITY
    |--------------------------------------------------------------------------
    | If API/local data still contains:
    |
    | content: "Some text"
    |
    | it will still render.
    |--------------------------------------------------------------------------
    */

    if (typeof content === "string") {
        return (
            <div className="guidance-content">
                <p>{content}</p>
            </div>
        );
    }


    /*
    |--------------------------------------------------------------------------
    | STRUCTURED BLOCK CONTENT
    |--------------------------------------------------------------------------
    */

    const blocks = Array.isArray(content.blocks)
        ? content.blocks
        : [];


    if (blocks.length === 0) {
        return null;
    }


    return (
        <div className="guidance-content">

            {blocks.map((block, blockIndex) => {

                /*
                |--------------------------------------------------------------------------
                | PARAGRAPH
                |--------------------------------------------------------------------------
                */

                if (block.type === "paragraph") {
                    return (
                        <p
                            key={`paragraph-${blockIndex}`}
                        >
                            {block.text}
                        </p>
                    );
                }


                /*
                |--------------------------------------------------------------------------
                | BULLET LIST
                |--------------------------------------------------------------------------
                */

                if (block.type === "bullets") {
                    return (
                        <ul
                            key={`bullets-${blockIndex}`}
                        >
                            {Array.isArray(block.items) &&
                                block.items.map(
                                    (
                                        bullet,
                                        bulletIndex
                                    ) => (
                                        <li
                                            key={`bullet-${blockIndex}-${bulletIndex}`}
                                        >
                                            {bullet.boldText && (
                                                <strong>
                                                    {bullet.boldText}
                                                </strong>
                                            )}

                                            <span>
                                                {bullet.text}
                                            </span>

                                            {bullet.suffix && (
                                                <span
                                                    className={
                                                        bullet.italicSuffix
                                                            ? "guidance-italic"
                                                            : ""
                                                    }
                                                >
                                                    {bullet.suffix}
                                                </span>
                                            )}
                                        </li>
                                    )
                                )}
                        </ul>
                    );
                }


                /*
                |--------------------------------------------------------------------------
                | UNKNOWN BLOCK
                |--------------------------------------------------------------------------
                */

                return null;
            })}

        </div>
    );
}


/*
|--------------------------------------------------------------------------
| MAIN COMPONENT
|--------------------------------------------------------------------------
*/

function EntryRequirements() {

    const [studentType, setStudentType] =
        useState("domestic");


    const [openItem, setOpenItem] =
        useState(0);


    /*
    |--------------------------------------------------------------------------
    | CURRENT DATA
    |--------------------------------------------------------------------------
    */

    const currentData =
        requirementsData[studentType];


    /*
    |--------------------------------------------------------------------------
    | ACTIVE + SORTED CORE REQUIREMENTS
    |--------------------------------------------------------------------------
    */

    const coreRequirements =
        currentData.coreRequirements
            .filter(
                (item) =>
                    item.isActive !== false
            )
            .sort(
                (a, b) =>
                    a.order - b.order
            );


    /*
    |--------------------------------------------------------------------------
    | ACTIVE + SORTED GUIDANCE
    |--------------------------------------------------------------------------
    */

    const guidance =
        currentData.guidance
            .filter(
                (item) =>
                    item.isActive !== false
            )
            .sort(
                (a, b) =>
                    a.order - b.order
            );


    /*
    |--------------------------------------------------------------------------
    | TOGGLE GUIDANCE
    |--------------------------------------------------------------------------
    */

    const toggleItem = (index) => {

        setOpenItem(
            openItem === index
                ? null
                : index
        );
    };


    /*
    |--------------------------------------------------------------------------
    | CHANGE DOMESTIC / INTERNATIONAL
    |--------------------------------------------------------------------------
    */

    const handleStudentTypeChange = (
        type
    ) => {

        setStudentType(type);

        // Open first accordion
        setOpenItem(0);
    };


    return (

        <section
            id="entry-requirements"
            className="entry-requirements-section"
        >

            <div className="entry-requirements-container">


                {/* =================================================
                    SECTION LABEL
                ================================================= */}

                <div className="entry-requirements-label">

                    <span className="entry-label-dot"></span>

                    <span>
                        ADMISSION GUIDELINES &amp; REQUIREMENTS
                    </span>

                </div>


                {/* =================================================
                    HEADING
                ================================================= */}

                <h2 className="entry-requirements-title">

                    Entry Requirements -

                    <br />

                    Admission Guidelines &amp;

                    <br />

                    Requirements

                </h2>


                {/* =================================================
                    MAIN CARD
                ================================================= */}

                <div className="requirements-card">


                    {/* =================================================
                        STUDENT TYPE TABS
                    ================================================= */}

                    <div className="student-type-tabs">


                        {/* DOMESTIC */}

                        <button
                            type="button"
                            className={
                                studentType ===
                                "domestic"
                                    ? "student-type-tab active"
                                    : "student-type-tab"
                            }
                            onClick={() =>
                                handleStudentTypeChange(
                                    "domestic"
                                )
                            }
                        >
                            DOMESTIC STUDENTS
                        </button>


                        {/* INTERNATIONAL */}

                        <button
                            type="button"
                            className={
                                studentType ===
                                "international"
                                    ? "student-type-tab active"
                                    : "student-type-tab"
                            }
                            onClick={() =>
                                handleStudentTypeChange(
                                    "international"
                                )
                            }
                        >
                            INTERNATIONAL STUDENTS
                        </button>


                    </div>


                    {/* =================================================
                        TABLE HEADERS
                    ================================================= */}

                    <div className="requirements-header">

                        <div className="requirements-header-left">
                            CORE REQUIREMENTS
                        </div>

                        <div className="requirements-header-right">
                            DETAILED GUIDANCE
                        </div>

                    </div>


                    {/* =================================================
                        CONTENT
                    ================================================= */}

                    <div className="requirements-content">


                        {/* =================================================
                            LEFT COLUMN
                        ================================================= */}

                        <div className="requirements-left-column">

                            {coreRequirements.length > 0 ? (

                                coreRequirements.map(
                                    (item) => (

                                        <div
                                            className="requirement-item"
                                            key={item.id}
                                        >

                                            <h3>
                                                {item.title}
                                            </h3>

                                            <p>
                                                {item.description}
                                            </p>

                                        </div>

                                    )

                                )

                            ) : (

                                <div className="requirement-item">

                                    <p>
                                        No requirements available.
                                    </p>

                                </div>

                            )}

                        </div>


                        {/* =================================================
                            RIGHT COLUMN
                        ================================================= */}

                        <div className="requirements-right-column">

                            {guidance.length > 0 ? (

                                guidance.map(
                                    (
                                        item,
                                        index
                                    ) => {

                                        const isOpen =
                                            openItem ===
                                            index;


                                        return (

                                            <div
                                                key={item.id}
                                                className={
                                                    isOpen
                                                        ? "guidance-item open"
                                                        : "guidance-item"
                                                }
                                            >


                                                {/* =================================================
                                                    GUIDANCE HEADER
                                                ================================================= */}

                                                <button
                                                    type="button"
                                                    className="guidance-header"
                                                    onClick={() =>
                                                        toggleItem(
                                                            index
                                                        )
                                                    }
                                                    aria-expanded={
                                                        isOpen
                                                    }
                                                >

                                                    <span>
                                                        {item.title}
                                                    </span>


                                                    <span className="guidance-icon">

                                                        {isOpen
                                                            ? "−"
                                                            : "+"}

                                                    </span>

                                                </button>


                                                {/* =================================================
                                                    GUIDANCE CONTENT
                                                ================================================= */}

                                                {isOpen && (

                                                    <GuidanceContent
                                                        content={
                                                            item.content
                                                        }
                                                    />

                                                )}

                                            </div>

                                        );
                                    }
                                )

                            ) : (

                                <div className="guidance-item">

                                    <div className="guidance-content">

                                        <p>
                                            No detailed guidance available.
                                        </p>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default EntryRequirements;
import { useState } from "react";
import "./EntryRequirements.css";

function EntryRequirements() {
    const [studentType, setStudentType] = useState("domestic");
    const [openItem, setOpenItem] = useState(0);

    const toggleItem = (index) => {
        setOpenItem(openItem === index ? null : index);
    };

    return (
        <section
            id="entry-requirements"
            className="entry-requirements-section"
        >
            <div className="entry-requirements-container">

                {/* =========================================
                    SECTION LABEL
                ========================================= */}

                <div className="entry-requirements-label">
                    <span className="entry-label-dot"></span>

                    <span>
                        ADMISSION GUIDELINES &amp; REQUIREMENTS
                    </span>
                </div>


                {/* =========================================
                    HEADING
                ========================================= */}

                <h2 className="entry-requirements-title">
                    Entry Requirements -
                    <br />
                    Admission Guidelines &amp;
                    <br />
                    Requirements
                </h2>


                {/* =========================================
                    MAIN REQUIREMENTS CARD
                ========================================= */}

                <div className="requirements-card">

                    {/* =====================================
                        DOMESTIC / INTERNATIONAL TABS
                    ===================================== */}

                    <div className="student-type-tabs">

                        <button
                            type="button"
                            className={
                                studentType === "domestic"
                                    ? "student-type-tab active"
                                    : "student-type-tab"
                            }
                            onClick={() =>
                                setStudentType("domestic")
                            }
                        >
                            DOMESTIC STUDENTS
                        </button>

                        <button
                            type="button"
                            className={
                                studentType === "international"
                                    ? "student-type-tab active"
                                    : "student-type-tab"
                            }
                            onClick={() =>
                                setStudentType("international")
                            }
                        >
                            INTERNATIONAL STUDENTS
                        </button>

                    </div>


                    {/* =====================================
                        TABLE HEADERS
                    ===================================== */}

                    <div className="requirements-header">

                        <div className="requirements-header-left">
                            CORE REQUIREMENTS
                        </div>

                        <div className="requirements-header-right">
                            DETAILED GUIDANCE
                        </div>

                    </div>


                    {/* =====================================
                        CONTENT
                    ===================================== */}

                    {studentType === "domestic" ? (

                        <div className="requirements-content">

                            {/* =================================
                                LEFT COLUMN
                            ================================= */}

                            <div className="requirements-left-column">

                                <div className="requirement-item">

                                    <h3>
                                        IDENTIFICATION
                                    </h3>

                                    <p>
                                        Government-issued photo ID
                                        required with the application.
                                    </p>

                                </div>


                                <div className="requirement-item">

                                    <h3>
                                        ACADEMIC PREREQUISITE
                                    </h3>

                                    <p>
                                        Candidates must possess a
                                        minimum of a Grade 12
                                        equivalent qualification.
                                    </p>

                                </div>


                                <div className="requirement-item">

                                    <h3>
                                        AGE &amp; ACADEMY DISCRETION
                                    </h3>

                                    <p>
                                        Applicants must meet the
                                        minimum age requirement and
                                        satisfy the Academy's
                                        admission criteria.
                                    </p>

                                </div>

                            </div>


                            {/* =================================
                                RIGHT COLUMN
                            ================================= */}

                            <div className="requirements-right-column">

                                {/* SPECIAL ADMISSION */}

                                <div
                                    className={
                                        openItem === 0
                                            ? "guidance-item open"
                                            : "guidance-item"
                                    }
                                >

                                    <button
                                        type="button"
                                        className="guidance-header"
                                        onClick={() =>
                                            toggleItem(0)
                                        }
                                    >
                                        <span>
                                            SPECIAL ADMISSION
                                        </span>

                                        <span className="guidance-icon">
                                            {openItem === 0
                                                ? "−"
                                                : "+"}
                                        </span>
                                    </button>


                                    {openItem === 0 && (
                                        <div className="guidance-content">

                                            {studentType === "domestic" ? (
                                                <p>
                                                    Domestic applicants aged
                                                    18 years or older who lack
                                                    standard academic
                                                    prerequisites may still
                                                    qualify if relevant skills
                                                    or work experience
                                                    demonstrate a strong
                                                    likelihood of success.
                                                    Applicants may be required
                                                    to successfully complete a
                                                    foundation test. Admission
                                                    is granted at the Academy's
                                                    discretion.
                                                </p>
                                            ) : (
                                                <p>
                                                    International applicants
                                                    may be considered based on
                                                    their academic background,
                                                    relevant skills and
                                                    supporting documentation.
                                                    Admission is subject to
                                                    Academy requirements.
                                                </p>
                                            )}

                                        </div>
                                    )}

                                </div>


                                {/* SELECTION PROCESS */}

                                <div
                                    className={
                                        openItem === 1
                                            ? "guidance-item open"
                                            : "guidance-item"
                                    }
                                >

                                    <button
                                        type="button"
                                        className="guidance-header"
                                        onClick={() =>
                                            toggleItem(1)
                                        }
                                    >
                                        <span>
                                            SELECTION PROCESS
                                        </span>

                                        <span className="guidance-icon">
                                            {openItem === 1
                                                ? "−"
                                                : "+"}
                                        </span>
                                    </button>


                                    {openItem === 1 && (
                                        <div className="guidance-content">

                                            <p>
                                                Applicants may be evaluated
                                                through the Academy's
                                                admission and selection
                                                process.
                                            </p>

                                        </div>
                                    )}

                                </div>


                                {/* STUDENT SUPPORT */}

                                <div
                                    className={
                                        openItem === 2
                                            ? "guidance-item open"
                                            : "guidance-item"
                                    }
                                >

                                    <button
                                        type="button"
                                        className="guidance-header"
                                        onClick={() =>
                                            toggleItem(2)
                                        }
                                    >
                                        <span>
                                            STUDENT SUPPORT
                                        </span>

                                        <span className="guidance-icon">
                                            {openItem === 2
                                                ? "−"
                                                : "+"}
                                        </span>
                                    </button>


                                    {openItem === 2 && (
                                        <div className="guidance-content">

                                            <p>
                                                Students receive guidance
                                                throughout the admission and
                                                academic process.
                                            </p>

                                        </div>
                                    )}

                                </div>

                            </div>

                        </div>

                    ) : (

                        <div className="requirements-content">

                            <div className="requirements-left-column">

                                <div className="requirement-item">

                                    <h3>
                                        IDENTIFICATION
                                    </h3>

                                    <p>
                                        Valid passport or government-issued
                                        identification is required.
                                    </p>

                                </div>


                                <div className="requirement-item">

                                    <h3>
                                        ACADEMIC PREREQUISITE
                                    </h3>

                                    <p>
                                        Applicants must provide an
                                        equivalent academic qualification.
                                    </p>

                                </div>


                                <div className="requirement-item">

                                    <h3>
                                        INTERNATIONAL DOCUMENTATION
                                    </h3>

                                    <p>
                                        Additional documents may be required
                                        for international applicants.
                                    </p>

                                </div>

                            </div>


                            <div className="requirements-right-column">

                                <div
                                    className={
                                        openItem === 0
                                            ? "guidance-item open"
                                            : "guidance-item"
                                    }
                                >

                                    <button
                                        type="button"
                                        className="guidance-header"
                                        onClick={() =>
                                            toggleItem(0)
                                        }
                                    >
                                        <span>
                                            INTERNATIONAL ADMISSION
                                        </span>

                                        <span className="guidance-icon">
                                            {openItem === 0
                                                ? "−"
                                                : "+"}
                                        </span>
                                    </button>

                                    {openItem === 0 && (
                                        <div className="guidance-content">

                                            <p>
                                                International applicants
                                                should provide the required
                                                academic and identification
                                                documents for assessment.
                                                Admission is subject to the
                                                Academy's requirements.
                                            </p>

                                        </div>
                                    )}

                                </div>


                                <div
                                    className={
                                        openItem === 1
                                            ? "guidance-item open"
                                            : "guidance-item"
                                    }
                                >

                                    <button
                                        type="button"
                                        className="guidance-header"
                                        onClick={() =>
                                            toggleItem(1)
                                        }
                                    >
                                        <span>
                                            SELECTION PROCESS
                                        </span>

                                       <span className="guidance-icon">
                                            {openItem === 1
                                                ? "−"
                                                : "+"}
                                        </span>
                                    </button>
                                    {openItem === 1 && (
                                        <div className="guidance-content">

                                            <p>
                                                International applicants
                                                should provide the required
                                                academic and identification
                                                documents for assessment.
                                                Admission is subject to the
                                                Academy's requirements.
                                            </p>

                                        </div>
                                    )}

                                </div>


                                <div
                                    className={
                                        openItem === 2
                                            ? "guidance-item open"
                                            : "guidance-item"
                                    }
                                >

                                    <button
                                        type="button"
                                        className="guidance-header"
                                        onClick={() =>
                                            toggleItem(2)
                                        }
                                    >
                                        <span>
                                            STUDENT SUPPORT
                                        </span>

                                        <span className="guidance-icon">
                                            {openItem === 2
                                                ? "−"
                                                : "+"}
                                        </span>
                                    </button>
                                        {openItem === 2 && (
                                        <div className="guidance-content">

                                            <p>
                                                International applicants
                                                should provide the required
                                                academic and identification
                                                documents for assessment.
                                                Admission is subject to the
                                                Academy's requirements.
                                            </p>

                                        </div>
                                    )}
                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </div>
        </section>
    );
}

export default EntryRequirements;
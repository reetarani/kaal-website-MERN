
import { useState } from "react";
import "./StudentDirectory.css";

const batches = [
    { label: "Batch 2025", folder: "batch-1", year: "2025" },
    { label: "Batch 2024", folder: "batch-2", year: "2024" },
    { label: "Batch 2023", folder: "batch-3", year: "2023" },
    { label: "Batch 2022", folder: "batch-4", year: "2022" },
];

// Add each student's exact filename from public/images/students.
const studentImages = {
    "batch-1": [
        "Akash-A-Rathod.png",
        "Harikrishna-Kottary.png",
        "Melroy-Saldanha.png",
        "Rainjonga-Palzor-Lepcha.png",
        "Saurav-Sanjay-Tolge.png",
        "Smitta-Singla.png",
        "Stanly-Jones.png",
        "Tajminur-Hoque.png",
        "Waseem-Yousuf.png",
    ],

    "batch-2": [
        "Anand-Samudre.png",
        "Darshana.Vidyasini.png",
        "Rahul.Rajput.png",
        "Roshan.A.S.png",
        "Rudra-Pratap-Shah.png",
        "Sushanth-Pandurang-Jadhav.png",
        "Tharun-Kumar-S.png",
        "Thejas.Y.png",
        "Thejas-Raju-S.png",
        "Vishal-T-Shah.png",
    ],

    "batch-3": [],
    "batch-4": [],
};

function getStudentName(filename) {
    return filename
        .replace(/\.(png|jpe?g|webp)$/i, "")
        .replace(/[-_.]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function StudentDirectory() {
    const [selectedBatch, setSelectedBatch] = useState("batch-1");

    const activeBatch = batches.find(
        (batch) => batch.folder === selectedBatch
    );

    const images = studentImages[selectedBatch] || [];

    return (
        <section className="student-directory">
            <div className="student-directory-container">
                <header className="student-directory-header">
                    <div>
                        <p className="student-directory-eyebrow">
                            MEET THE STUDENTS
                        </p>

                        <h2>Explore our student directory.</h2>
                    </div>

                    <p className="student-directory-subtitle">
                        Four batches. A growing community.
                    </p>
                </header>

                <div
                    className="student-batch-tabs"
                    role="group"
                    aria-label="Filter students by batch"
                >
                    {batches.map((batch) => (
                        <button
                            key={batch.folder}
                            type="button"
                            className={
                                selectedBatch === batch.folder
                                    ? "student-batch-tab active"
                                    : "student-batch-tab"
                            }
                            onClick={() => setSelectedBatch(batch.folder)}
                            aria-pressed={selectedBatch === batch.folder}
                        >
                            {batch.label}
                        </button>
                    ))}
                </div>

                <div className="student-directory-meta">
                    <p>
                        <strong>Batch 01</strong> / {activeBatch.year}
                    </p>

                    <span>
                        Showing {images.length} students
                    </span>
                </div>

                {images.length > 0 ? (
                    <div className="student-directory-grid">
                        {images.map((filename, index) => {
                            const name = getStudentName(filename);
                            const imagePath =
                                `/images/students/${selectedBatch}/${filename}`;

                            const isFeatured =
                                selectedBatch === "batch-1" &&
                                filename.toLowerCase().replace(/\.png$/, "") ===
                                    "akash-a-rathod";

                            return (
                                <article
                                    className={
                                        isFeatured
                                            ? "student-card student-card-featured"
                                            : "student-card"
                                    }
                                    key={`${selectedBatch}-${filename}`}
                                >
                                    <div className="student-card-photo">
                                        <img
                                            src={imagePath}
                                            alt={name}
                                            loading={index < 3 ? "eager" : "lazy"}
                                            onError={(event) => {
                                                event.currentTarget.style.visibility =
                                                    "hidden";
                                            }}
                                        />
                                    </div>

                                    {isFeatured ? (
                                        <div className="student-award">
                                            <div
                                                className="student-award-icon"
                                                aria-hidden="true"
                                            >
                                                🏅
                                            </div>

                                            <div className="student-award-content">
                                                <h3>{name}</h3>
                                                <p>Best Outgoing Student</p>
                                                <span>
                                                    PRO LIGHT · {activeBatch.year}
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="student-card-info">
                                            <h3>{name}</h3>

                                            <div className="student-card-footer">
                                                <span>KAAL STUDENT</span>
                                                <small>
                                                    {activeBatch.label}
                                                </small>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <p className="student-directory-empty">
                        Add the student image filenames for {activeBatch.label}
                        to display this batch.
                    </p>
                )}
            </div>
        </section>
    );
}

export default StudentDirectory;
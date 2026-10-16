import { useState } from "react";
import "./KaalInAction.css";

const galleryItems = [
    {
        id: 1,
        category: "INTERNSHIP",
        image: "/images/kaal-action/internship.jpg",
        alt: "KAAL students during internship",
        layout: "large",
    },
    {
        id: 2,
        category: "STUDENTS",
        image: "/images/kaal-action/students.jpg",
        alt: "KAAL students",
        layout: "students",
    },
    {
        id: 3,
        category: "CAMPUS",
        image: "/images/kaal-action/campus.jpg",
        alt: "KAAL campus",
        layout: "campus",
    },
    {
        id: 4,
        category: "EQUIPMENT",
        image: "/images/kaal-action/equipment.jpg",
        alt: "KAAL equipment",
        layout: "equipment",
    },
    {
        id: 5,
        category: "CAMPUS",
        image: "/images/kaal-action/campus-labs.jpg",
        alt: "KAAL campus labs",
        layout: "campus-labs",
    },
    {
        id: 6,
        category: "INTERNSHIP",
        image: "/images/kaal-action/internship-1.png",
        alt: "KAAL internship",
        layout: "internship",
    },
];


/* =========================================================
   FILTER TABS
========================================================= */

const categories = [
    "ALL",
    "INTERNSHIP",
    "STUDENTS",
    "CAMPUS",
    "EQUIPMENT",
];


/* =========================================================
   CATEGORIES TO SHOW IN ALL
========================================================= */

const allCategories = [
    "INTERNSHIP",
    "STUDENTS",
    "CAMPUS",
    "EQUIPMENT",
];


function KaalInAction() {

    const [activeCategory, setActiveCategory] = useState("ALL");


    /* =====================================================
       GALLERY FILTER
       
       ALL:
       Show ONLY ONE image per category.
       
       FILTER:
       Show ALL images belonging to selected category.
    ===================================================== */

    const filteredItems =
    activeCategory === "ALL"
        ? galleryItems.slice(0, 5)
        : galleryItems.filter(
              (item) => item.category === activeCategory
          );


    return (
        <section
            id="kaal-in-action"
            className="kaal-action-section"
        >

            <div className="kaal-action-container">


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="kaal-action-header">

                    <div className="kaal-action-label">

                        <span className="kaal-action-label-icon">
                            •
                        </span>

                        <span>
                            INSIDE THE ACADEMY
                        </span>

                    </div>


                    <h2 className="kaal-action-title">
                        KAAL IN ACTION
                    </h2>


                    <p className="kaal-action-description">
                        See what fellow students are learning and creating
                        in the KAAL community.
                    </p>

                </div>


                {/* =================================================
                    FILTERS
                ================================================= */}

                <div className="kaal-action-filters">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={
                                activeCategory === category
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveCategory(category)
                            }
                        >
                            {category}
                        </button>

                    ))}

                </div>


                {/* =================================================
                    GALLERY
                ================================================= */}

                <div
                    className={`kaal-action-gallery ${
                        activeCategory === "ALL"
                            ? "is-all"
                            : "is-filtered"
                    }`}
                >

                    {filteredItems.map((item) => (

                        <article
                            key={item.id}
                            className={`kaal-action-item ${
                                activeCategory === "ALL"
                                    ? item.layout
                                    : "filtered"
                            }`}
                        >

                            <img
                                src={item.image}
                                alt={item.alt}
                                loading="lazy"
                            />


                            {/* =====================================
                                IMAGE LABEL
                            ===================================== */}

                            <div className="kaal-action-image-label">

                                <img
                                    src="/images/kaal-favicon.png"
                                    alt=""
                                    className="kaal-action-logo"
                                />

                                <span>
                                    {item.category}
                                </span>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default KaalInAction;
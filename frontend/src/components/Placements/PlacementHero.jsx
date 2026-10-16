import { useState } from "react";
import "./PlacementHero.css";
import BrochurePopup from "../BrochurePopup/BrochurePopup";

function PlacementHero() {
    const [isBrochurePopupOpen, setIsBrochurePopupOpen] = useState(false);

    const openBrochurePopup = () => {
        setIsBrochurePopupOpen(true);
    };

    const closeBrochurePopup = () => {
        setIsBrochurePopupOpen(false);
    };

    return (
        <>
            <section className="placement-hero">
                <div className="placement-hero-background" />

                <div className="placement-hero-container">
                    <div className="placement-hero-main">

                        {/* LEFT: HEADING */}
                        <div className="placement-hero-heading">
                            <div className="placement-hero-eyebrow">
                                <span className="placement-hero-line" />
                                FROM THE CLASSROOM TO THE MAINSTAGE
                            </div>

                            <h1>
                                Placements
                                <br />
                                &amp; Career
                                <br />
                                Support<span>.</span>
                            </h1>

                            <div className="placement-hero-underline" />
                        </div>

                        {/* RIGHT: BROCHURE CARD */}
                        <div className="placement-hero-card">
                            <p>
                                Our network connects you to top festivals,
                                touring crews, production houses, and rental
                                companies across the world.
                            </p>

                            <button
                                type="button"
                                className="placement-brochure-button"
                                onClick={openBrochurePopup}
                            >
                                Download Brochure

                                <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M12 3V15M7 10L12 15L17 10M5 17V21H19V17"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>

                            <span className="placement-hero-card-caption">
                                Sound. Light. Visuals. Your next move starts here.
                            </span>
                        </div>
                    </div>

                    {/* BOTTOM NAVIGATION */}
                    <nav
                        className="placement-hero-navigation"
                        aria-label="Placement page sections"
                    >
                        <span className="placement-nav-intro">
                            BEHIND EVERY GREAT SHOW.
                        </span>

                        <a href="#festivals-touring">
                            Festivals &amp; Touring
                        </a>

                        <a href="#production-houses">
                            Production Houses
                        </a>

                        <a href="#rental-companies">
                            Rental Companies
                        </a>

                        <a
                            href="#career-pathways"
                            className="placement-nav-explore"
                        >
                            Explore your path
                            <span aria-hidden="true">↓</span>
                        </a>
                    </nav>
                </div>
            </section>

            {/* REUSABLE BROCHURE POPUP */}
            <BrochurePopup
                isOpen={isBrochurePopupOpen}
                onClose={closeBrochurePopup}
            />
        </>
    );
}

export default PlacementHero;
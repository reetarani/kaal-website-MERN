import { useEffect } from "react";
import ContactForm from "../Contact/ContactForm";
import "./BrochurePopup.css";

function BrochurePopup({ isOpen, onClose, onDownload }) {
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="brochure-modal-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                className="brochure-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="brochure-modal-title"
            >
                <button
                    type="button"
                    className="brochure-modal-close"
                    onClick={onClose}
                    aria-label="Close popup"
                >
                    &times;
                </button>

                <span className="brochure-modal-eyebrow">
                    KAAL ACADEMY
                </span>

                <h2 id="brochure-modal-title">
                    Get the Placement Brochure
                </h2>

                <p className="brochure-modal-description">
                    Share your details to access our placement and career
                    support brochure.
                </p>

                <ContactForm
                    eyebrow="GET IN TOUCH"
                    title="Download your brochure"
                    defaultCourse=""
                    onSubmit={onDownload}
                />
            </div>
        </div>
    );
}

export default BrochurePopup;
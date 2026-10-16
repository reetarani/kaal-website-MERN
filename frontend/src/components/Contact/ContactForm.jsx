
import { useRef, useState } from "react";

const DEFAULT_COURSES = [
    "Pro Audio Course",
    "Pro Light Course",
    "Pro Visual Course",
];

function ContactForm({
    eyebrow = "GET IN TOUCH",
    title = "For queries, campus tours & admissions.",
    courses = DEFAULT_COURSES,
    defaultCourse = "",
    onSubmit,
}) {
    const [selectedCourse, setSelectedCourse] = useState(defaultCourse);
    const [courseError, setCourseError] = useState("");
    const [submitMessage, setSubmitMessage] = useState("");
    const courseSelectorRef = useRef(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmitMessage("");

        if (!selectedCourse) {
            setCourseError("Please select a course.");

            courseSelectorRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });

            return;
        }

        setCourseError("");

        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            if (onSubmit) {
                await onSubmit(data);
            } else {
                // Temporary behavior until the backend API is connected.
                console.log("Enquiry data:", data);
            }

            setSubmitMessage("Thank you! Your form has been submitted.");
        } catch (error) {
            console.error("Enquiry submission failed:", error);
            setSubmitMessage(
                "Unable to submit your enquiry. Please try again."
            );
        }
    };

    return (
        <div className="get-in-touch-form-card">
            <span className="get-in-touch-form-label">
                {eyebrow}
            </span>

            <h2>{title}</h2>

            <div
                className={`course-selector ${courseError ? "has-error" : ""}`}
                ref={courseSelectorRef}
            >
                <span className="course-selector-label">
                    SELECT COURSE <span className="required-star">*</span>
                </span>

                <div className="course-buttons">
                    {courses.map((course) => (
                        <button
                            type="button"
                            key={course}
                            className={
                                selectedCourse === course
                                    ? "course-button active"
                                    : "course-button"
                            }
                            aria-pressed={selectedCourse === course}
                            onClick={() => {
                                setSelectedCourse(course);
                                setCourseError("");
                            }}
                        >
                            {course}
                        </button>
                    ))}
                </div>

                {courseError && (
                    <span className="course-error" role="alert">
                        {courseError}
                    </span>
                )}
            </div>

            <form
                className="get-in-touch-form"
                onSubmit={handleSubmit}
            >
                <input
                    type="hidden"
                    name="course"
                    value={selectedCourse}
                />

                <div className="form-row">
                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name*"
                        autoComplete="name"
                        required
                    />

                    <input
                        type="tel"
                        name="mobile"
                        placeholder="Mobile Number*"
                        autoComplete="tel"
                        required
                    />
                </div>

                <div className="form-row">
                    <input
                        type="text"
                        name="city"
                        placeholder="City*"
                        autoComplete="address-level2"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email*"
                        autoComplete="email"
                        required
                    />
                </div>

                <textarea
                    name="message"
                    placeholder="Your Message*"
                    required
                />

                <button
                    type="submit"
                    className="send-message-button"
                >
                    <span>Send Message</span>
                    <span className="send-message-arrow">→</span>
                </button>

                {submitMessage && (
                    <p className="form-submit-message" role="status">
                        {submitMessage}
                    </p>
                )}
            </form>
        </div>
    );
}

export default ContactForm;

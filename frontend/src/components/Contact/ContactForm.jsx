import { useRef, useState } from "react";
import "./ContactForm.css";

const DEFAULT_COURSES = [
    "Pro Audio",
    "Pro Light",
    "Pro Visuals",
    "Help me choose",
];

const DEFAULT_ENQUIRIES = [
    "Admissions",
    "Course information",
    "Campus tour",
    "Fees and payment",
    "Other",
];

function ContactForm({
    eyebrow = "GET IN TOUCH",
    title = "What’s on your mind?",
    courses = DEFAULT_COURSES,
    defaultCourse = "",
    onSubmit,
}) {
    const [selectedCourse, setSelectedCourse] = useState(defaultCourse);
    const [submitMessage, setSubmitMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const courseSelectorRef = useRef(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSubmitMessage("");

        const form = event.currentTarget;
        const formData = new FormData(form);

        const data = Object.fromEntries(formData.entries());
        data.course = selectedCourse;

        setIsSubmitting(true);

        try {
            if (onSubmit) {
                await onSubmit(data);
            } else {
                console.log("Enquiry data:", data);
            }

            setSubmitMessage("Thank you! Your enquiry has been submitted.");
            form.reset();
            setSelectedCourse(defaultCourse);
        } catch (error) {
            console.error("Enquiry submission failed:", error);
            setSubmitMessage(
                "Unable to submit your enquiry. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="get-in-touch-form-card">
            <span className="get-in-touch-form-label">
                {eyebrow}
            </span>

            <h2 className="get-in-touch-form-title">{title}</h2>

            <p className="get-in-touch-form-description">
                Fill in a few details to prepare your enquiry.
            </p>

            <p className="get-in-touch-form-note">
                Fields marked * are required.
            </p>

            <form
                className="get-in-touch-form"
                onSubmit={handleSubmit}
            >
                <div className="contact-fields-grid">
                    <div className="contact-field">
                        <label htmlFor="contact-full-name">
                            Full name *
                        </label>
                        <input
                            id="contact-full-name"
                            type="text"
                            name="fullName"
                            placeholder="Your full name"
                            autoComplete="name"
                            required
                        />
                    </div>

                    <div className="contact-field">
                        <label htmlFor="contact-email">
                            Email address *
                        </label>
                        <input
                            id="contact-email"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="contact-field">
                        <label htmlFor="contact-phone">
                            Phone number
                        </label>
                        <input
                            id="contact-phone"
                            type="tel"
                            name="mobile"
                            placeholder="Include country code (optional)"
                            autoComplete="tel"
                        />
                    </div>

                    <div className="contact-field">
                        <label htmlFor="contact-gender">Gender</label>
                        <select id="contact-gender" name="gender" defaultValue="">
                            <option value="" disabled>
                                Select an option
                            </option>
                            <option value="Female">Female</option>
                            <option value="Male">Male</option>
                            <option value="Non-binary">Non-binary</option>
                            <option value="Prefer not to say">
                                Prefer not to say
                            </option>
                        </select>
                    </div>
                </div>

                <div className="contact-field contact-enquiry-field">
                    <label htmlFor="contact-enquiry">
                        How can we help? *
                    </label>
                    <select
                        id="contact-enquiry"
                        name="enquiryType"
                        defaultValue=""
                        required
                    >
                        <option value="" disabled>
                            Choose your enquiry
                        </option>
                        {DEFAULT_ENQUIRIES.map((enquiry) => (
                            <option key={enquiry} value={enquiry}>
                                {enquiry}
                            </option>
                        ))}
                    </select>
                </div>

                <div
                    className="contact-course-selector"
                    ref={courseSelectorRef}
                >
                    <p className="contact-course-heading">
                        I’m interested in <span>(optional)</span>
                    </p>

                    <div className="contact-course-buttons">
                        {courses.map((course) => (
                            <button
                                type="button"
                                key={course}
                                className={`contact-course-button ${
                                    selectedCourse === course ? "active" : ""
                                } ${
                                    course === "Help me choose"
                                        ? "help-me-choose"
                                        : ""
                                }`}
                                aria-pressed={selectedCourse === course}
                                onClick={() =>
                                    setSelectedCourse(
                                        selectedCourse === course ? "" : course
                                    )
                                }
                            >
                                {course}
                            </button>
                        ))}
                    </div>

                    <input
                        type="hidden"
                        name="course"
                        value={selectedCourse}
                    />
                </div>

                <div className="contact-field contact-message-field">
                    <label htmlFor="contact-message">
                        Your message *
                    </label>
                    <textarea
                        id="contact-message"
                        name="message"
                        placeholder="Tell us what you’d like to know..."
                        required
                    />
                    <p className="contact-message-hint">
                        Share a little context so the team can understand
                        your enquiry.
                    </p>
                </div>

                <button
                    type="submit"
                    className="send-message-button"
                    disabled={isSubmitting}
                >
                    <span>
                        {isSubmitting
                            ? "Submitting..."
                            : "Prepare my enquiry"}
                    </span>
                    {!isSubmitting && (
                        <span className="send-message-arrow">↗</span>
                    )}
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
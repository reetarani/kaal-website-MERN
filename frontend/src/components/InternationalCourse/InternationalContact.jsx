
import "./InternationalContact.css";

function InternationalContact() {
    const handleSubmit = (event) => {
        event.preventDefault();

        const form = event.currentTarget;

        if (!form.reportValidity()) return;

        const formData = new FormData(form);
        const enquiry = Object.fromEntries(formData.entries());

        const subject = encodeURIComponent(
            `International enquiry - ${enquiry.course}`
        );

        const body = encodeURIComponent(
            `Full name: ${enquiry.fullName}\n` +
            `Email: ${enquiry.email}\n` +
            `Country of residence: ${enquiry.country}\n` +
            `Phone: ${enquiry.phone || "Not provided"}\n` +
            `Course interest: ${enquiry.course}\n` +
            `Highest qualification: ${enquiry.qualification}\n\n` +
            `Enquiry:\n${enquiry.message || "Not provided"}`
        );

        window.location.href =
            `mailto:admin@kaal.co?subject=${subject}&body=${body}`;
    };

    return (
        <section className="international-contact" id="contact">
            <div className="international-contact-container">
                {/* Left content */}
                <div className="international-contact-intro">
                    <p className="international-contact-eyebrow">
                        LET’S BEGIN
                    </p>

                    <h2>
                        Your questions.
                        <br />
                        Our next conversation.
                    </h2>

                    <p className="international-contact-description">
                        Tell us where you’re joining from and what you’d
                        like to study. Prepare an enquiry for KAAL’s
                        admissions team.
                    </p>

                    <a
                        href="mailto:admin@kaal.co"
                        className="international-contact-email"
                    >
                        admin@kaal.co <span aria-hidden="true">↗</span>
                    </a>

                    <p className="international-contact-note">
                        Prefer a direct conversation? Email us your questions.
                    </p>
                </div>

                {/* Enquiry form */}
                <form
                    className="international-contact-form"
                    onSubmit={handleSubmit}
                >
                    <div className="international-contact-fields">
                        <div className="international-contact-field">
                            <label htmlFor="international-full-name">
                                Full name *
                            </label>
                            <input
                                id="international-full-name"
                                name="fullName"
                                type="text"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="international-contact-field">
                            <label htmlFor="international-email">
                                Email *
                            </label>
                            <input
                                id="international-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="international-contact-field">
                            <label htmlFor="international-country">
                                Country of residence *
                            </label>
                            <input
                                id="international-country"
                                name="country"
                                type="text"
                                autoComplete="country-name"
                                required
                            />
                        </div>

                        <div className="international-contact-field">
                            <label htmlFor="international-phone">
                                Phone with country code
                            </label>
                            <input
                                id="international-phone"
                                name="phone"
                                type="tel"
                                autoComplete="tel"
                                placeholder="+ country code"
                            />
                        </div>

                        <div className="international-contact-field">
                            <label htmlFor="international-course">
                                Course interest *
                            </label>
                            <select
                                id="international-course"
                                name="course"
                                defaultValue=""
                                required
                            >
                                <option value="" disabled>
                                    Select a course
                                </option>
                                <option value="Pro Audio">Pro Audio</option>
                                <option value="Pro Lights">Pro Lights</option>
                                <option value="Pro Visuals">Pro Visuals</option>
                            </select>
                        </div>

                        <div className="international-contact-field">
                            <label htmlFor="international-qualification">
                                Highest qualification *
                            </label>
                            <input
                                id="international-qualification"
                                name="qualification"
                                type="text"
                                placeholder="e.g. Grade 12 / equivalent"
                                required
                            />
                        </div>

                        <div className="international-contact-field international-contact-field-full">
                            <label htmlFor="international-message">
                                What would you like to know?
                            </label>
                            <textarea
                                id="international-message"
                                name="message"
                                rows="4"
                                placeholder="Course details, eligibility, fees, or planning your visit..."
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="international-contact-submit"
                    >
                        Prepare my enquiry <span aria-hidden="true">↗</span>
                    </button>

                    <p className="international-contact-form-note">
                        Your enquiry will be prepared in your default email
                        application for you to review and send.
                    </p>
                </form>
            </div>
        </section>
    );
}

export default InternationalContact;

import { useState } from "react";
import "./GetInTouch.css";

function GetInTouch() {
    const [selectedCourse, setSelectedCourse] = useState("Pro Audio Course");

    const courses = [
        "Pro Audio Course",
        "Pro Light Course",
        "Pro Visual Course",
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        // Backend/API integration can be added here later.
        console.log("Form submitted");
    };

    return (
        <section className="get-in-touch-section" id="contact">

            <div className="get-in-touch-container">

                {/* =====================================================
                    LEFT SIDE
                ===================================================== */}

                <div className="get-in-touch-left">

                    {/* Image Card */}
                    <div className="get-in-touch-image-card">

                        <img
                            src="/images/get-in-touch.png"
                            alt="Kaal Academy students working in production studio"
                        />

                        <div className="get-in-touch-image-overlay"></div>

                        <div className="get-in-touch-image-content">

                            <span className="get-in-touch-image-label">
                                VISIT OUR SPACE
                            </span>

                            <h2>
                                Experience state-of-
                                the-art labs and
                                production suites.
                            </h2>

                        </div>

                    </div>


                    {/* Campus Address */}
                    <div className="get-in-touch-info">

                        <div className="get-in-touch-info-item">

                            <div className="get-in-touch-icon">
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path
                                        d="M20 10.5C20 15.5 12 22 12 22C12 22 4 15.5 4 10.5C4 6.36 7.58 3 12 3C16.42 3 20 6.36 20 10.5Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                    <circle
                                        cx="12"
                                        cy="10"
                                        r="2.5"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </div>

                            <div className="get-in-touch-info-content">

                                <span className="get-in-touch-info-label">
                                    CAMPUS ADDRESS
                                </span>

                                <p>
                                    2nd Floor, Manandi Plaza, St Mark's Rd,
                                    <br />
                                    Shanthala Nagar, Ashok Nagar, Bengaluru,
                                    <br />
                                    Karnataka 560001
                                </p>

                            </div>

                        </div>


                        {/* Email */}
                        <div className="get-in-touch-info-item">

                            <div className="get-in-touch-icon">

                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <rect
                                        x="3"
                                        y="5"
                                        width="18"
                                        height="14"
                                        rx="2"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    />

                                    <path
                                        d="M4 7L12 13L20 7"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                            </div>

                            <div className="get-in-touch-info-content">

                                <span className="get-in-touch-info-label">
                                    ADMISSIONS EMAIL
                                </span>

                                <a href="mailto:admin@kaal.co">
                                    admin@kaal.co
                                </a>

                            </div>

                        </div>


                        {/* Phone */}
                        <div className="get-in-touch-info-item">

                            <div className="get-in-touch-icon">

                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path
                                        d="M6.6 3H4.8C3.8 3 3 3.8 3 4.8C3 13.75 10.25 21 19.2 21C20.2 21 21 20.2 21 19.2V17.4C21 16.8 20.6 16.25 20.05 16.05L16.9 14.8C16.35 14.58 15.72 14.72 15.3 15.15L13.9 16.55C11.3 15.25 8.75 12.7 7.45 10.1L8.85 8.7C9.28 8.28 9.42 7.65 9.2 7.1L7.95 3.95C7.75 3.4 7.2 3 6.6 3Z"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                            </div>

                            <div className="get-in-touch-info-content">

                                <span className="get-in-touch-info-label">
                                    ADMISSIONS HOTLINE
                                </span>

                                <a href="tel:+917411183950">
                                    +91-74111-83950
                                </a>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =====================================================
                    RIGHT SIDE FORM
                ===================================================== */}

                <div className="get-in-touch-form-card">

                    <span className="get-in-touch-form-label">
                        GET IN TOUCH
                    </span>

                    <h2>
                        For queries, campus tours &amp; admissions.
                    </h2>


                    {/* Course */}
                    <div className="course-selector">

                        <span className="course-selector-label">
                            SELECT COURSE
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
                                    onClick={() =>
                                        setSelectedCourse(course)
                                    }
                                >
                                    {course}
                                </button>
                            ))}

                        </div>

                    </div>


                    {/* Form */}
                    <form
                        className="get-in-touch-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-row">

                            <input
                                type="text"
                                name="fullName"
                                placeholder="Full Name*"
                                required
                            />

                            <input
                                type="tel"
                                name="mobile"
                                placeholder="Mobile Number*"
                                required
                            />

                        </div>


                        <div className="form-row">

                            <input
                                type="text"
                                name="city"
                                placeholder="City*"
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email*"
                                required
                            />

                        </div>


                        <textarea
                            name="message"
                            placeholder="Your Message*"
                            required
                        ></textarea>


                        <button
                            type="submit"
                            className="send-message-button"
                        >
                            <span>Send Message</span>

                            <span className="send-message-arrow">
                                →
                            </span>
                        </button>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default GetInTouch;
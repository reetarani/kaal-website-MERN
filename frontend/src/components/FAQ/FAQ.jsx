import { useState } from "react";
import "./FAQ.css";

const faqData = {
    course: [
        {
            question: "HOW LONG IS THE PRO AUDIO COURSE?",
            answer:
                "The offline course runs for nine months, divided into three trimesters of three months each.",
        },
        {
            question: "WHAT QUALIFICATION DO I NEED TO APPLY?",
            answer:
                "Students who have completed their required educational qualification can apply for the Pro Audio course.",
        },
        {
            question: "CAN THE DOMESTIC FEE BE PAID IN INSTALMENTS?",
            answer:
                "Yes, the domestic course fee can be paid in instalments as per the available fee structure.",
        },
        {
            question: "IS THIS COURSE AVAILABLE ONLINE?",
            answer:
                "The Pro Audio course is designed as an offline learning program at the academy.",
        },
        {
            question: "WILL I RECEIVE A CERTIFICATE?",
            answer:
                "Yes, students who successfully complete the course will receive a certificate.",
        },
    ],

    placement: [
        {
            question: "WHAT KIND OF PLACEMENT SUPPORT DOES KAAL PROVIDE?",
            answer:
                "KAAL provides active placement assistance, including industry connections, internship opportunities, and job placements based on student performance.",
        },
        {
            question: "ARE INTERNSHIPS INCLUDED AS PART OF THE COURSE?",
            answer:
                "Yes. Internships are an integral part of the KAAL learning experience. Students get opportunities to work on real events, productions, and live shows.",
        },
        {
            question: "WHAT TYPES OF COMPANIES DOES KAAL CONNECT WITH FOR PLACEMENTS?",
            answer:
                "KAAL connects students with event production companies, rental houses and concert crews within the live sound and lighting industry.",
        },
        {
            question: "DO INTERNSHIPS LEAD TO FULL-TIME JOBS?",
            answer:
                "Yes. Many internships convert into full-time opportunities based on performance, professionalism, and industry requirements.",
        },
    ],
};

function FAQ({ type = "course" }) {
    const isPlacement = type === "placement";
    const items = faqData[type] || faqData.course;

    const [activeIndex, setActiveIndex] = useState(0);

    const handleToggle = (index) => {
        setActiveIndex((current) =>
            current === index ? null : index
        );
    };

    return (
        <section
            className={`faq-section ${
                isPlacement ? "faq-placement-section" : ""
            }`}
        >
            <div className="faq-container">

                {/* LEFT CONTENT */}
                <div className="faq-intro">
                    <div className="faq-label">
                        <span className="faq-label-line" />

                        <span>
                            {isPlacement
                                ? "A LITTLE MORE CLARITY"
                                : "FREQUENTLY ASKED QUESTIONS"}
                        </span>
                    </div>

                    <h2 className="faq-title">
                        NEED TO
                        <span>KNOW MORE?</span>
                    </h2>

                    <p className="faq-description">
                        {isPlacement
                            ? "Your questions about internships, placements, and what comes next."
                            : "Find quick answers about the Pro Audio program, eligibility, fees and certification."}
                    </p>

                    {isPlacement && (
                        <a
                            href="/contact"
                            className="faq-contact-link"
                        >
                            Talk to our team <span>↗</span>
                        </a>
                    )}
                </div>

                {/* RIGHT ACCORDION */}
                <div className="faq-list">
                    {items.map((item, index) => {
                        const isOpen = activeIndex === index;

                        return (
                            <div
                                className={`faq-item ${
                                    isOpen ? "is-open" : ""
                                }`}
                                key={item.question}
                            >
                                <button
                                    type="button"
                                    className="faq-question"
                                    onClick={() =>
                                        handleToggle(index)
                                    }
                                    aria-expanded={isOpen}
                                >
                                    <span>{item.question}</span>

                                    <span className="faq-icon">
                                        {isOpen ? "−" : "+"}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="faq-answer">
                                        <p>{item.answer}</p>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default FAQ;

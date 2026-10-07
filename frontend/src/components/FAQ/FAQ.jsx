import { useState } from "react";
import "./FAQ.css";

const faqData = [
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
];

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleToggle = (index) => {
        setActiveIndex(
            activeIndex === index ? null : index
        );
    };

    return (
        <section className="faq-section">
            <div className="faq-container">

                {/* LEFT CONTENT */}
                <div className="faq-intro">

                    <div className="faq-label">
                        <span className="faq-label-line"></span>

                        <span>
                            FREQUENTLY ASKED QUESTIONS
                        </span>
                    </div>

                    <h2 className="faq-title">
                        NEED TO
                        <span>KNOW MORE?</span>
                    </h2>

                    <p className="faq-description">
                        Find quick answers about the Pro Audio
                        program, eligibility, fees and certification.
                    </p>

                </div>

                {/* RIGHT ACCORDION */}
                <div className="faq-list">

                    {faqData.map((item, index) => {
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
                                    <span>
                                        {item.question}
                                    </span>

                                    <span className="faq-icon">
                                        {isOpen ? "−" : "+"}
                                    </span>
                                </button>

                                {isOpen && (
                                    <div className="faq-answer">
                                        <p>
                                            {item.answer}
                                        </p>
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
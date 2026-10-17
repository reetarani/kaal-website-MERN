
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
            question:
                "WHAT KIND OF PLACEMENT SUPPORT DOES KAAL PROVIDE?",
            answer:
                "KAAL provides active placement assistance, including industry connections, internship opportunities, and job placements based on student performance.",
        },
        {
            question:
                "ARE INTERNSHIPS INCLUDED AS PART OF THE COURSE?",
            answer:
                "Yes. Internships are an integral part of the KAAL learning experience. Students get opportunities to work on real events, productions, and live shows.",
        },
        {
            question:
                "WHAT TYPES OF COMPANIES DOES KAAL CONNECT WITH FOR PLACEMENTS?",
            answer:
                "KAAL connects students with event production companies, rental houses and concert crews within the live sound and lighting industry.",
        },
        {
            question:
                "DO INTERNSHIPS LEAD TO FULL-TIME JOBS?",
            answer:
                "Yes. Many internships convert into full-time opportunities based on performance, professionalism, and industry requirements.",
        },
    ],

    international: [
        {
            question: "Can I apply with an overseas qualification?",
            answer:
                "The supplied course eligibility is Grade 12 or equivalent. Share your qualification with admissions to confirm equivalence and the documents required.",
        },
        {
            question: "Is the course online or on campus?",
            answer:
                "The course is designed for in-person learning at KAAL in Bengaluru. Contact admissions to confirm the current programme format and schedule.",
        },
        {
            question: "What does the international fee include?",
            answer:
                "Contact the KAAL admissions team to confirm the current international course fee, inclusions, applicable taxes, and payment schedule.",
        },
        {
            question: "Are accommodation and travel included?",
            answer:
                "Accommodation and travel are arranged independently by students. The KAAL team can provide guidance to help you explore suitable accommodation options around Bengaluru.",
        },
        {
            question: "Can KAAL advise me about travel documents?",
            answer:
                "The admissions team can guide you on course-related documents and general pre-arrival information. Visa approval and issuance are decided by the relevant authorities.",
        },
    ],

    contact: [
        {
            question: "Can I visit before choosing a course?",
            answer:
                "Use the form to enquire about a campus visit. The team can help you discuss availability and plan your visit.",
        },
        {
            question:
                "I’m not sure which course is right for me.",
            answer:
                "Tell us about your interests and goals through the enquiry form. Our admissions team can help you explore Pro Audio, Pro Light, and Pro Visuals.",
        },
        {
            question:
                "Can international students enquire here?",
            answer:
                "Yes. International students can use the contact form to ask about course eligibility, fees, documentation, and studying at KAAL in Bengaluru.",
        },
    ],
};

function FAQ({ type = "course" }) {
    const isPlacement = type === "placement";
    const isInternational = type === "international";
    const isContact = type === "contact";

    const items = faqData[type] || faqData.course;

    const [activeIndex, setActiveIndex] = useState(0);

    const handleToggle = (index) => {
        setActiveIndex((current) =>
            current === index ? null : index
        );
    };

    const sectionClass = [
        "faq-section",
        isPlacement ? "faq-placement-section" : "",
        isInternational ? "faq-international-section" : "",
        isContact ? "faq-contact-section" : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <section className={sectionClass}>
            <div className="faq-container">
                {/* LEFT CONTENT */}
                <div className="faq-intro">
                    {isContact ? (
                        <>
                            <div className="faq-contact-label">
                                BEFORE YOU SAY HELLO
                            </div>

                            <h2 className="faq-contact-title">
                                A few helpful answers.
                            </h2>
                        </>
                    ) : isInternational ? (
                        <>
                            <div className="faq-international-label">
                                A LITTLE MORE CLARITY
                            </div>

                            <h2 className="faq-international-title">
                                New country.
                                <br />
                                Natural questions.
                            </h2>

                            <p className="faq-international-description">
                                We’ve brought the essentials together.
                                <br />
                                For details specific to you, talk to admissions.
                            </p>
                        </>
                    ) : (
                        <>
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
                        </>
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
                                    onClick={() => handleToggle(index)}
                                    aria-expanded={isOpen}
                                >
                                    <span>{item.question}</span>

                                    <span
                                        className="faq-icon"
                                        aria-hidden="true"
                                    >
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

import { useState } from "react";
import Header from "../../components/Header/header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import CampusHero from "../../components/CampusExperience/CampusHero";
import FormProgress from "../../components/CampusExperience/FormProgress";
import OptionCard from "../../components/CampusExperience/OptionCard";
import FormNavigation from "../../components/CampusExperience/FormNavigation";

import "../../components/CampusExperience/CampusExperience.css";
import "./CampusExperience.css";

const STEPS = [
    {
        field: "visitorType",
        title: "Welcome to your KAAL experience.",
        description:
            "Let’s make this about you. Tell us who’s joining us today.",
        options: [
            {
                value: "student",
                title: "Prospective student",
                description: "I’m exploring my next steps.",
                icon: "♟",
            },
            {
                value: "parent",
                title: "Parent / guardian",
                description: "I’m helping someone find their path.",
                icon: "♟",
            },
            {
                value: "other",
                title: "Other",
                description: "I’d like to discover KAAL.",
                icon: "/images/user.png",
            },
        ],
    },
    {
        field: "background",
        title: "What best describes you?",
        description:
            "A little context helps us point you in the right direction.",
        options: [
            {
                value: "school",
                title: "In school / finishing Grade 12",
                description: "Exploring what comes next.",
                number: "01",
            },
            {
                value: "college",
                title: "College student / graduate",
                description: "Ready to find my direction.",
                number: "02",
            },
            {
                value: "working",
                title: "Working / changing careers",
                description: "Looking for a new creative path.",
                number: "03",
            },
        ],
    },
    {
        field: "interest",
        title: "What sparks your curiosity?",
        description:
            "Choose a starting point. You can explore everything on the tour.",
        options: [
            {
                value: "audio",
                title: "Pro Audio",
                description: "Live sound, mixing and systems.",
                icon: "〰",
            },
            {
                value: "light",
                title: "Pro Light",
                description: "Lighting design and programming.",
                icon: "☼",
            },
            {
                value: "all",
                title: "Sound, Light & AV",
                description: "I'd like to explore it all.",
                icon: "◇",
            },
        ],
    },
];

const INITIAL_FORM = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    marketingConsent: false,
};

function CampusExperience() {
    const [step, setStep] = useState(1);

    const [answers, setAnswers] = useState({
        visitorType: "",
        background: "",
        interest: "",
    });

    const [formData, setFormData] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const currentStep = STEPS[step - 1];

    const selectOption = (field, value) => {
        setAnswers((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: "",
        }));
    };

    const handleFormChange = (event) => {
        const { name, value, type, checked } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));
    };

    const handleContinue = () => {
        const field = currentStep.field;

        if (!answers[field]) {
            setErrors((previous) => ({
                ...previous,
                [field]: "Please select an option to continue.",
            }));
            return;
        }

        setErrors({});
        setStep((previous) => previous + 1);
    };

    const handleBack = () => {
        setErrors({});
        setStep((previous) => Math.max(1, previous - 1));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First name is required.";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last name is required.";
        }

        if (
            !formData.email.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!formData.city.trim()) {
            newErrors.city = "City is required.";
        }

        if (
            formData.phone.trim() &&
            !/^[0-9+() -]{7,20}$/.test(formData.phone)
        ) {
            newErrors.phone = "Enter a valid phone number.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        // Frontend only for now. Connect the backend API later.
        console.log("Campus Experience enquiry:", {
            ...answers,
            ...formData,
        });

        setSubmitted(true);
    };

    return (
         <>
        <Header />
        <main className="campus-experience-page">
            <section className="campus-experience-layout">
                <CampusHero />

                <section className="campus-experience-form-panel">
                    <FormProgress step={step} />

                    {!submitted && step <= 3 && (
                        <div className="campus-step-content">
                            <h2
                                className={
                                    step === 1
                                        ? ""
                                        : "campus-step-question"
                                }
                            >
                                {currentStep.title}
                            </h2>

                            <p className="campus-step-description">
                                {currentStep.description}
                            </p>

                            <div className="campus-options">
                                {currentStep.options.map((option) => (
                                    <OptionCard
                                        key={option.value}
                                        option={option}
                                        selected={
                                            answers[currentStep.field] ===
                                            option.value
                                        }
                                        onSelect={(value) =>
                                            selectOption(
                                                currentStep.field,
                                                value
                                            )
                                        }
                                    />
                                ))}
                            </div>

                            {errors[currentStep.field] && (
                                <p className="campus-error" role="alert">
                                    {errors[currentStep.field]}
                                </p>
                            )}

                            <FormNavigation
                                step={step}
                                onBack={handleBack}
                                onContinue={handleContinue}
                                backHref="/"
                            />

                            {step === 3 && (
                                <p className="campus-explore-bottom">
                                    Just exploring?{" "}
                                    <a href="/">
                                        Take a look around first
                                    </a>
                                </p>
                            )}
                        </div>
                    )}

                    {!submitted && step === 4 && (
                        <form
                            className="campus-intro-form"
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            <h2>One last thing. Let's get introduced.</h2>

                            <p className="campus-step-description">
                                Tell us a little about yourself before you
                                step inside.
                            </p>

                            <div className="campus-fields-grid">
                                <div className="campus-field">
                                    <label htmlFor="campus-first-name">
                                        First name *
                                    </label>
                                    <input
                                        id="campus-first-name"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleFormChange}
                                        autoComplete="given-name"
                                        required
                                    />
                                    {errors.firstName && (
                                        <small className="campus-error">
                                            {errors.firstName}
                                        </small>
                                    )}
                                </div>

                                <div className="campus-field">
                                    <label htmlFor="campus-last-name">
                                        Last name *
                                    </label>
                                    <input
                                        id="campus-last-name"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleFormChange}
                                        autoComplete="family-name"
                                        required
                                    />
                                    {errors.lastName && (
                                        <small className="campus-error">
                                            {errors.lastName}
                                        </small>
                                    )}
                                </div>

                                <div className="campus-field campus-field-full">
                                    <label htmlFor="campus-email">
                                        Email address *
                                    </label>
                                    <input
                                        id="campus-email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleFormChange}
                                        autoComplete="email"
                                        required
                                    />
                                    {errors.email && (
                                        <small className="campus-error">
                                            {errors.email}
                                        </small>
                                    )}
                                </div>

                                <div className="campus-field">
                                    <label htmlFor="campus-phone">
                                        Phone (optional)
                                    </label>
                                    <input
                                        id="campus-phone"
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleFormChange}
                                        autoComplete="tel"
                                    />
                                    {errors.phone && (
                                        <small className="campus-error">
                                            {errors.phone}
                                        </small>
                                    )}
                                </div>

                                <div className="campus-field">
                                    <label htmlFor="campus-city">
                                        City *
                                    </label>
                                    <input
                                        id="campus-city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleFormChange}
                                        autoComplete="address-level2"
                                        required
                                    />
                                    {errors.city && (
                                        <small className="campus-error">
                                            {errors.city}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <label className="campus-consent">
                                <input
                                    type="checkbox"
                                    name="marketingConsent"
                                    checked={formData.marketingConsent}
                                    onChange={handleFormChange}
                                />
                                <span>
                                    I'd like to hear from KAAL about courses
                                    and campus visits.
                                </span>
                            </label>

                            <div className="campus-final-actions">
                                <button
                                    type="button"
                                    className="campus-back-button"
                                    onClick={handleBack}
                                >
                                    ← Back
                                </button>

                                <button
                                    type="submit"
                                    className="campus-continue-button campus-start-button"
                                >
                                    Start my experience <span>→</span>
                                </button>
                            </div>

                            <p className="campus-explore-bottom">
                                Just exploring?{" "}
                                <a href="/">
                                    Take a look around first
                                </a>
                            </p>
                        </form>
                    )}

                    {submitted && (
                        <div className="campus-success" role="status">
                            <div className="campus-success-icon">✓</div>
                            <h2>You're one step closer.</h2>
                            <p>
                                Thank you, {formData.firstName}. Your
                                introduction is complete.
                            </p>
                            <a href="/" className="campus-continue-button">
                                Explore KAAL <span>→</span>
                            </a>
                        </div>
                    )}
                </section>
            </section>
        </main>
        <Footer />
        </>
    );
}

export default CampusExperience;

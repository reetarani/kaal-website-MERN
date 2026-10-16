import "./CampusExperience.css";

function FormProgress({ step }) {
    return (
        <div className="campus-form-header">
            <span className="campus-form-eyebrow">
                MAKE IT YOUR EXPERIENCE
            </span>

            <span className="campus-step-count">
                {String(step).padStart(2, "0")} / 04
            </span>

            <div
                className="campus-progress"
                aria-label={`Step ${step} of 4`}
            >
                {[1, 2, 3, 4].map((item) => (
                    <span
                        key={item}
                        className={item <= step ? "is-complete" : ""}
                    />
                ))}
            </div>
        </div>
    );
}

export default FormProgress;

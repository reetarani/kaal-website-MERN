import "./CampusExperience.css";

function FormNavigation({
    step,
    onBack,
    onContinue,
    continueLabel = "Continue",
    backHref = "/",
}) {
    return (
        <div className="campus-step-actions">
            {step === 1 ? (
                <a href={backHref} className="campus-explore-link">
                    Just exploring?{" "}
                    <strong>Take a look around first.</strong>
                </a>
            ) : (
                <button
                    type="button"
                    className="campus-back-button"
                    onClick={onBack}
                >
                    ← Back
                </button>
            )}

            <button
                type="button"
                className="campus-continue-button"
                onClick={onContinue}
            >
                {continueLabel} <span aria-hidden="true">→</span>
            </button>
        </div>
    );
}

export default FormNavigation;
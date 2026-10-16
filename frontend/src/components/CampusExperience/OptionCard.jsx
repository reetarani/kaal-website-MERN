import "./CampusExperience.css";

function OptionCard({ option, selected, onSelect }) {
    return (
        <button
            type="button"
            className={`campus-option ${selected ? "is-selected" : ""}`}
            onClick={() => onSelect(option.value)}
            aria-pressed={selected}
        >
            {option.number ? (
                <span className="campus-option-number">
                    {option.number}
                </span>
            ) : (
                <span className="campus-option-icon" aria-hidden="true">
                    {option.icon}
                </span>
            )}

            <span className="campus-option-copy">
                <strong>{option.title}</strong>
                <small>{option.description}</small>
            </span>

            <span className="campus-radio" aria-hidden="true" />
        </button>
    );
}

export default OptionCard;
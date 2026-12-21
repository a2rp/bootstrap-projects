import { goalOptions } from "../../data/onboardingData.js";

function PreferencesStep({ values, errors, onToggleGoal, onChange }) {
    return (
        <div>
            <fieldset className="border-0 p-0 m-0">
                <legend className="fs-6 fw-semibold mb-1">
                    What would you like to focus on first?
                </legend>
                <p className="small text-body-secondary mb-3">
                    Choose one or more areas that sound useful.
                </p>
                <div className="row g-3">
                    {goalOptions.map((goal) => {
                        const checked = values.goals.includes(goal.value);
                        return (
                            <div className="col-sm-6" key={goal.value}>
                                <label
                                    className={`card h-100 ${checked ? "border-primary bg-primary-subtle" : ""}`}
                                >
                                    <span className="card-body d-flex align-items-center gap-3">
                                        <input
                                            className="form-check-input flex-shrink-0 mt-0"
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => onToggleGoal(goal.value)}
                                            aria-label={goal.label}
                                        />
                                        <span className="d-flex align-items-center gap-2">
                                            <i
                                                className={`bi ${goal.icon} text-primary`}
                                                aria-hidden="true"
                                            />
                                            <span className="fw-semibold">{goal.label}</span>
                                        </span>
                                    </span>
                                </label>
                            </div>
                        );
                    })}
                </div>
                {errors.goals ? (
                    <p className="text-danger small mt-2 mb-0" role="alert">
                        {errors.goals}
                    </p>
                ) : null}
            </fieldset>
            <hr className="my-4" />
            <div className="form-check">
                <input
                    className="form-check-input"
                    id="product-updates"
                    type="checkbox"
                    checked={values.productUpdates}
                    onChange={(event) => onChange("productUpdates", event.target.checked)}
                />
                <label className="form-check-label" htmlFor="product-updates">
                    Include occasional product tips in this demo preference
                </label>
                <div className="form-text">
                    This is only a local UI choice. Nothing will be sent.
                </div>
            </div>
        </div>
    );
}

export default PreferencesStep;

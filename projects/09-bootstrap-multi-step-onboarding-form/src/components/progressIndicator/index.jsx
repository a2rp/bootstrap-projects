function ProgressIndicator({ steps, currentStep }) {
    const progress = ((currentStep + 1) / steps.length) * 100;
    const active = steps[currentStep];

    return (
        <section className="mb-4" aria-label="Onboarding progress">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-2">
                <p className="small fw-semibold mb-0">
                    Step {currentStep + 1} of {steps.length}
                </p>
                <p className="small text-body-secondary mb-0" aria-live="polite">
                    {active.label}
                </p>
            </div>
            <div
                className="progress"
                role="progressbar"
                aria-label="Onboarding progress"
                aria-valuenow={Math.round(progress)}
                aria-valuemin="0"
                aria-valuemax="100"
            >
                <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <ol className="list-unstyled d-none d-md-flex justify-content-between gap-2 mt-3 mb-0">
                {steps.map((step, index) => {
                    const isCurrent = index === currentStep;
                    const isComplete = index < currentStep;
                    return (
                        <li
                            className={`small ${isCurrent ? "fw-semibold text-primary" : "text-body-secondary"}`}
                            aria-current={isCurrent ? "step" : undefined}
                            key={step.id}
                        >
                            <span className="me-2" aria-hidden="true">
                                {isComplete ? (
                                    <i className="bi bi-check-circle-fill" />
                                ) : (
                                    <i
                                        className={`bi ${isCurrent ? "bi-record-circle" : "bi-circle"}`}
                                    />
                                )}
                            </span>
                            {step.shortLabel}
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

export default ProgressIndicator;

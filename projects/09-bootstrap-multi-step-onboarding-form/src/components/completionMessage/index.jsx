import { completionMessage } from "../../data/onboardingData.js";

function CompletionMessage({ onRestart }) {
    return (
        <section className="text-center py-4 py-md-5" aria-live="polite">
            <div
                className="rounded-circle bg-success-subtle text-success d-inline-flex align-items-center justify-content-center mb-4"
                style={{ width: "5rem", height: "5rem" }}
            >
                <i className="bi bi-check-lg fs-1" aria-hidden="true" />
            </div>
            <p className="small text-success fw-semibold text-uppercase mb-2">Demo complete</p>
            <h2 className="h3 fw-bold mb-3" id="onboarding-title">
                {completionMessage.title}
            </h2>
            <p className="text-body-secondary mx-auto mb-4" style={{ maxWidth: "34rem" }}>
                {completionMessage.description}
            </p>
            <button className="btn btn-outline-primary" type="button" onClick={onRestart}>
                <i className="bi bi-arrow-counterclockwise me-2" aria-hidden="true" />
                Start again
            </button>
        </section>
    );
}

export default CompletionMessage;

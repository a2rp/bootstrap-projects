import { siteData } from "../../data/siteData.js";

function StepNavigation({ currentStep, onBack, onContinue, onComplete }) {
    const isReview = currentStep === 3;

    return (
        <div className="d-flex justify-content-between align-items-center gap-3 border-top pt-4 mt-4">
            {currentStep > 0 ? (
                <button className="btn btn-outline-secondary" type="button" onClick={onBack}>
                    <i className="bi bi-arrow-left me-2" aria-hidden="true" />
                    {siteData.actions.back}
                </button>
            ) : (
                <span className="small text-body-secondary">About 2 minutes</span>
            )}
            {isReview ? (
                <button className="btn btn-primary" type="button" onClick={onComplete}>
                    {siteData.actions.finish}
                    <i className="bi bi-check2 ms-2" aria-hidden="true" />
                </button>
            ) : (
                <button className="btn btn-primary" type="button" onClick={onContinue}>
                    {siteData.actions.continue}
                    <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                </button>
            )}
        </div>
    );
}

export default StepNavigation;

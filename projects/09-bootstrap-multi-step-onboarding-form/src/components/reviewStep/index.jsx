import { experienceOptions, goalOptions, roleOptions } from "../../data/onboardingData.js";

function findLabel(options, value, fallback = "Not provided") {
    return options.find((option) => option.value === value)?.label || fallback;
}

function ReviewSection({ title, stepIndex, onEdit, children }) {
    return (
        <section className="list-group-item px-0 py-3" aria-label={title}>
            <div className="d-flex justify-content-between align-items-start gap-3">
                <div className="flex-grow-1">
                    <h3 className="h6 fw-semibold mb-2">{title}</h3>
                    {children}
                </div>
                <button
                    className="btn btn-sm btn-outline-secondary flex-shrink-0"
                    type="button"
                    onClick={() => onEdit(stepIndex)}
                    aria-label={`Edit ${title.toLowerCase()}`}
                >
                    <i className="bi bi-pencil me-sm-1" aria-hidden="true" />
                    <span className="d-none d-sm-inline">Edit</span>
                </button>
            </div>
        </section>
    );
}

function ReviewStep({ values, onEdit }) {
    const selectedGoals = goalOptions.filter((goal) => values.goals.includes(goal.value));

    return (
        <div className="list-group list-group-flush">
            <ReviewSection title="Account details" stepIndex={0} onEdit={onEdit}>
                <dl className="row small mb-0">
                    <dt className="col-sm-4 text-body-secondary">Name</dt>
                    <dd className="col-sm-8 mb-1">{values.fullName}</dd>
                    <dt className="col-sm-4 text-body-secondary">Email</dt>
                    <dd className="col-sm-8 mb-0">{values.email}</dd>
                </dl>
            </ReviewSection>
            <ReviewSection title="Profile" stepIndex={1} onEdit={onEdit}>
                <dl className="row small mb-0">
                    <dt className="col-sm-4 text-body-secondary">Role</dt>
                    <dd className="col-sm-8 mb-1">{findLabel(roleOptions, values.role)}</dd>
                    <dt className="col-sm-4 text-body-secondary">Organization</dt>
                    <dd className="col-sm-8 mb-1">{values.organization || "Not provided"}</dd>
                    <dt className="col-sm-4 text-body-secondary">Experience</dt>
                    <dd className="col-sm-8 mb-0">
                        {findLabel(experienceOptions, values.experience)}
                    </dd>
                </dl>
            </ReviewSection>
            <ReviewSection title="Preferences" stepIndex={2} onEdit={onEdit}>
                <div className="d-flex flex-wrap gap-2 mb-2">
                    {selectedGoals.map((goal) => (
                        <span className="badge rounded-pill text-bg-light border" key={goal.value}>
                            <i className={`bi ${goal.icon} me-1`} aria-hidden="true" />
                            {goal.label}
                        </span>
                    ))}
                </div>
                <p className="small text-body-secondary mb-0">
                    Product tips:{" "}
                    {values.productUpdates ? "Included in this demo preference" : "Not selected"}
                </p>
            </ReviewSection>
        </div>
    );
}

export default ReviewStep;

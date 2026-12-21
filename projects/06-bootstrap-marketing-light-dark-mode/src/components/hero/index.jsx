import { marketingData } from "../../data/marketingData.js";
import { siteData } from "../../data/siteData.js";

function Hero() {
    const { hero } = marketingData;

    return (
        <section className="container py-5" id="top" aria-labelledby="hero-title">
            <div className="row align-items-center g-3 g-lg-5 py-lg-4">
                <div className="col-lg-6">
                    <p className="badge rounded-pill bg-primary-subtle text-primary-emphasis border border-primary-subtle px-3 py-2 mb-4">
                        <i className="bi bi-stars me-2" aria-hidden="true" />
                        {hero.eyebrow}
                    </p>
                    <h1 className="display-3 fw-semibold lh-1 mb-4" id="hero-title">
                        {hero.title}
                    </h1>
                    <p className="lead text-body-secondary mb-4">{hero.description}</p>
                    <div className="d-flex flex-wrap gap-3">
                        <a
                            className="btn btn-primary btn-lg rounded-pill px-4"
                            href={hero.primaryAction.href}
                        >
                            {hero.primaryAction.label}
                            <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                        </a>
                        <a
                            className="btn btn-outline-secondary btn-lg rounded-pill px-4"
                            href={hero.secondaryAction.href}
                        >
                            {hero.secondaryAction.label}
                        </a>
                    </div>
                    <p className="small text-body-secondary mt-4 mb-0">
                        <i className="bi bi-info-circle me-2" aria-hidden="true" />
                        {hero.note}
                    </p>
                </div>
                <div className="col-lg-6">
                    <div className="card border shadow-lg rounded-4 overflow-hidden">
                        <div className="card-header bg-body border-0 px-4 pt-4 pb-3">
                            <div className="d-flex justify-content-between align-items-center gap-3">
                                <div className="d-flex align-items-center gap-3">
                                    <span
                                        className="badge text-bg-primary rounded-3 p-2"
                                        aria-hidden="true"
                                    >
                                        <i className="bi bi-sun-fill fs-5" />
                                    </span>
                                    <div>
                                        <p className="small text-body-secondary mb-1">
                                            {siteData.brand} workspace
                                        </p>
                                        <h2 className="h5 fw-semibold mb-0">
                                            A steady start to Monday
                                        </h2>
                                    </div>
                                </div>
                                <span className="badge rounded-pill bg-success-subtle text-success-emphasis border border-success-subtle">
                                    On track
                                </span>
                            </div>
                        </div>
                        <div className="card-body px-4 pb-4">
                            <div className="row g-3 mb-4">
                                <div className="col-6">
                                    <div className="bg-body-tertiary rounded-3 p-3 h-100">
                                        <p className="small text-body-secondary mb-2">
                                            Today’s focus
                                        </p>
                                        <p className="h4 fw-semibold mb-1">03</p>
                                        <p className="small mb-0">clear priorities</p>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="bg-body-tertiary rounded-3 p-3 h-100">
                                        <p className="small text-body-secondary mb-2">
                                            Team rhythm
                                        </p>
                                        <p className="h4 fw-semibold mb-1">Good</p>
                                        <p className="small mb-0">ready for the week</p>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="fw-semibold">Project pulse</span>
                                <span className="small text-body-secondary">This week</span>
                            </div>
                            <div
                                className="progress mb-4"
                                role="progressbar"
                                aria-label="Illustrative project progress"
                                aria-valuenow="68"
                                aria-valuemin="0"
                                aria-valuemax="100"
                            >
                                <div className="progress-bar" style={{ width: "68%" }} />
                            </div>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item bg-transparent px-0 d-flex align-items-center gap-3">
                                    <i
                                        className="bi bi-check-circle-fill text-success"
                                        aria-hidden="true"
                                    />
                                    <span className="flex-grow-1">Set the launch priorities</span>
                                    <span className="badge bg-success-subtle text-success-emphasis">
                                        Done
                                    </span>
                                </li>
                                <li className="list-group-item bg-transparent px-0 d-flex align-items-center gap-3">
                                    <i className="bi bi-circle text-primary" aria-hidden="true" />
                                    <span className="flex-grow-1">Review the first draft</span>
                                    <span className="badge bg-primary-subtle text-primary-emphasis">
                                        Today
                                    </span>
                                </li>
                                <li className="list-group-item bg-transparent px-0 d-flex align-items-center gap-3">
                                    <i
                                        className="bi bi-circle text-body-secondary"
                                        aria-hidden="true"
                                    />
                                    <span className="flex-grow-1">Share a short team update</span>
                                    <span className="badge bg-body-secondary text-body-emphasis border">
                                        Next
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <p className="small text-body-secondary text-center mt-3 mb-0">
                        Illustrative workspace preview for this demo
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Hero;

import siteData from "../../data/siteData.js";

const Hero = () => {
    const { hero } = siteData;

    return (
        <section id="home" className="container py-5 py-lg-5" aria-labelledby="hero-title">
            <div className="row align-items-center g-5 py-lg-5">
                <div className="col-12 col-lg-6">
                    <p className="text-uppercase text-primary fw-semibold small mb-3">
                        {hero.eyebrow}
                    </p>
                    <h1 className="display-3 fw-bold lh-sm mb-4" id="hero-title">
                        {hero.title}
                    </h1>
                    <p className="lead text-body-secondary mb-4">{hero.description}</p>
                    <div className="d-flex flex-wrap gap-3 mb-4">
                        <a className="btn btn-primary btn-lg" href={hero.primaryCta.href}>
                            {hero.primaryCta.label}
                            <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
                        </a>
                        <a
                            className="btn btn-outline-secondary btn-lg"
                            href={hero.secondaryCta.href}
                        >
                            {hero.secondaryCta.label}
                        </a>
                    </div>
                    <p className="small text-body-secondary mb-0">
                        <i
                            className="bi bi-check-circle-fill text-success me-2"
                            aria-hidden="true"
                        />
                        {hero.reassurance}
                    </p>
                </div>
                <div className="col-12 col-lg-6">
                    <div className="card border-0 shadow-lg" aria-label="Sample workspace preview">
                        <div className="card-header bg-body border-0 p-4 pb-0">
                            <div className="d-flex justify-content-between align-items-start gap-3">
                                <div>
                                    <p className="small text-body-secondary mb-1">
                                        SAMPLE WORKSPACE
                                    </p>
                                    <h2 className="h4 fw-bold mb-0">Product launch</h2>
                                </div>
                                <span className="badge rounded-pill text-bg-success-subtle text-success-emphasis">
                                    <i className="bi bi-circle-fill me-1" aria-hidden="true" />
                                    On track
                                </span>
                            </div>
                        </div>
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="fw-semibold">Launch checklist</span>
                                <span className="small text-body-secondary">6 of 8 complete</span>
                            </div>
                            <div
                                className="progress mb-4"
                                role="progressbar"
                                aria-label="Launch checklist progress"
                                aria-valuenow="75"
                                aria-valuemin="0"
                                aria-valuemax="100"
                            >
                                <div className="progress-bar w-75" />
                            </div>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item px-0 d-flex align-items-center gap-3">
                                    <i
                                        className="bi bi-check-circle-fill text-success"
                                        aria-hidden="true"
                                    />
                                    <span className="flex-grow-1">Define launch goals</span>
                                    <span className="badge text-bg-light">Done</span>
                                </li>
                                <li className="list-group-item px-0 d-flex align-items-center gap-3">
                                    <i
                                        className="bi bi-check-circle-fill text-success"
                                        aria-hidden="true"
                                    />
                                    <span className="flex-grow-1">Prepare product updates</span>
                                    <span className="badge text-bg-light">Done</span>
                                </li>
                                <li className="list-group-item px-0 d-flex align-items-center gap-3">
                                    <i className="bi bi-circle text-primary" aria-hidden="true" />
                                    <span className="flex-grow-1">Review the launch plan</span>
                                    <span className="badge text-bg-primary-subtle text-primary-emphasis">
                                        In progress
                                    </span>
                                </li>
                            </ul>
                            <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                                <span className="small text-body-secondary">
                                    Shared with the team
                                </span>
                                <span className="d-flex align-items-center gap-2 small">
                                    <i
                                        className="bi bi-people-fill text-primary"
                                        aria-hidden="true"
                                    />
                                    4 collaborators
                                </span>
                            </div>
                        </div>
                    </div>
                    <p className="small text-body-secondary text-center mt-3 mb-0">
                        Illustrative workspace preview
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Hero;

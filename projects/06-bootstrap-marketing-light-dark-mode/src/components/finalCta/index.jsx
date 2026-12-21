import { siteData } from "../../data/siteData.js";

function FinalCta() {
    return (
        <section className="container py-5 py-lg-6" aria-labelledby="final-cta-title">
            <div className="card border-0 bg-primary-subtle rounded-5 overflow-hidden">
                <div className="card-body p-4 p-md-5 p-xl-6 text-center">
                    <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-body text-primary p-3 mb-4"
                        aria-hidden="true"
                    >
                        <i className="bi bi-sun-fill fs-3" />
                    </span>
                    <p className="small fw-semibold text-uppercase text-primary mb-2">
                        A clearer next step
                    </p>
                    <h2 className="display-6 fw-semibold mb-3" id="final-cta-title">
                        Make a little more room for good work.
                    </h2>
                    <p
                        className="lead text-body-secondary mx-auto mb-4"
                        style={{ maxWidth: "42rem" }}
                    >
                        Explore the Daymark concept and see how a calmer daily rhythm could feel.
                    </p>
                    <a
                        className="btn btn-primary btn-lg rounded-pill px-4"
                        href={siteData.actions.final.href}
                    >
                        {siteData.actions.final.label}
                        <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                    </a>
                    <p className="small text-body-secondary mt-3 mb-0">
                        Frontend demo only. No account or service is connected.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default FinalCta;

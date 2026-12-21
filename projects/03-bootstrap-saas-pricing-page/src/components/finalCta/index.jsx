import siteData from "../../data/siteData.js";

const FinalCta = () => {
    const { finalCta } = siteData;

    return (
        <section id="get-started" className="container py-5" aria-labelledby="final-cta-title">
            <div className="bg-primary text-white rounded-4 p-4 p-md-5">
                <div className="row align-items-center g-4">
                    <div className="col-12 col-lg-8">
                        <p className="text-uppercase small fw-semibold mb-2">{finalCta.eyebrow}</p>
                        <h2 className="display-6 fw-bold" id="final-cta-title">
                            {finalCta.title}
                        </h2>
                        <p className="lead mb-0">{finalCta.description}</p>
                    </div>
                    <div className="col-12 col-lg-4 d-flex flex-column flex-sm-row flex-lg-column gap-3">
                        <a className="btn btn-light btn-lg" href={finalCta.primaryCta.href}>
                            {finalCta.primaryCta.label}
                            <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                        </a>
                        <a
                            className="btn btn-outline-light btn-lg"
                            href={finalCta.secondaryCta.href}
                        >
                            {finalCta.secondaryCta.label}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCta;

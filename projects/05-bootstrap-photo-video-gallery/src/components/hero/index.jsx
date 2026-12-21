import { siteData } from "../../data/siteData.js";

function Hero() {
    return (
        <section className="container py-5 py-lg-5" id="top" aria-labelledby="gallery-hero-title">
            <div className="row align-items-center gx-4 gy-5 py-lg-4">
                <div className="col-lg-6">
                    <p className="small fw-semibold text-uppercase text-primary mb-3">
                        <i className="bi bi-stars me-2" aria-hidden="true" />
                        {siteData.hero.eyebrow}
                    </p>
                    <h1 className="display-2 fw-semibold lh-1 mb-4" id="gallery-hero-title">
                        {siteData.hero.title.split("\n").map((line) => (
                            <span className="d-block" key={line}>
                                {line}
                            </span>
                        ))}
                    </h1>
                    <p className="lead text-body-secondary mb-4">{siteData.hero.description}</p>
                    <div className="d-flex flex-wrap gap-3">
                        <a className="btn btn-dark btn-lg rounded-pill px-4" href="#gallery">
                            {siteData.hero.actionLabel}
                            <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
                        </a>
                        <a
                            className="btn btn-outline-secondary btn-lg rounded-pill px-4"
                            href="#about"
                        >
                            About the journal
                        </a>
                    </div>
                    <div className="d-flex flex-wrap gap-4 mt-5 pt-2">
                        <div>
                            <p className="h3 fw-semibold mb-1">08</p>
                            <p className="small text-body-secondary mb-0">photographs</p>
                        </div>
                        <div>
                            <p className="h3 fw-semibold mb-1">01</p>
                            <p className="small text-body-secondary mb-0">short film</p>
                        </div>
                        <div>
                            <p className="h3 fw-semibold mb-1">01</p>
                            <p className="small text-body-secondary mb-0">local collection</p>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="position-relative">
                        <div className="ratio ratio-4x3 rounded-5 overflow-hidden shadow">
                            <img
                                className="img-fluid object-fit-cover"
                                src="/media/images/alpine-lake.jpg"
                                alt="Mountain peaks reflected in a calm alpine lake"
                                fetchPriority="high"
                            />
                        </div>
                        <div className="position-absolute bottom-0 start-0 translate-middle-y ms-3 ms-md-4">
                            <span className="badge text-bg-light border rounded-pill px-3 py-2 shadow-sm">
                                <i className="bi bi-camera me-2" aria-hidden="true" />
                                Notes from the field
                            </span>
                        </div>
                        <p className="small text-body-secondary text-end mt-3 mb-0">
                            A visual journal in stills and motion
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;

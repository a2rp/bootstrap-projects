import { marketingData } from "../../data/marketingData.js";
import SectionHeading from "../sectionHeading/index.jsx";

function Features() {
    const { features } = marketingData;

    return (
        <section className="container py-5 py-lg-6" id="features" aria-labelledby="features-title">
            <div className="row justify-content-between align-items-end g-4 mb-4 mb-lg-5">
                <div className="col-lg-7">
                    <SectionHeading
                        eyebrow={features.eyebrow}
                        title={features.title}
                        description={features.description}
                        titleId="features-title"
                        className="mb-0"
                    />
                </div>
                <div className="col-lg-auto">
                    <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis border border-primary-subtle px-3 py-2">
                        <i className="bi bi-stars me-2" aria-hidden="true" />A concept for focused
                        teams
                    </span>
                </div>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
                {features.items.map((feature, index) => (
                    <div className="col" key={feature.title}>
                        <article className="card h-100 border rounded-4 shadow-sm">
                            <div className="card-body p-4 p-xl-5">
                                <div className="d-flex justify-content-between align-items-start mb-4">
                                    <span
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary p-3"
                                        aria-hidden="true"
                                    >
                                        <i className={`bi ${feature.icon} fs-4`} />
                                    </span>
                                    <span className="small text-body-secondary">0{index + 1}</span>
                                </div>
                                <h3 className="h4 fw-semibold mb-3">{feature.title}</h3>
                                <p className="text-body-secondary mb-0">{feature.description}</p>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Features;

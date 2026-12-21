import siteData from "../../data/siteData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Benefits = () => {
    return (
        <section id="features" className="bg-body-tertiary py-5" aria-labelledby="features-title">
            <div className="container py-lg-4">
                <SectionHeading
                    eyebrow="A more connected workflow"
                    title="Less searching. More moving forward."
                    description="Flowbase brings the everyday pieces of team work together, so plans stay clear and decisions stay close to the work."
                    id="features-title"
                />
                <div className="row g-4 mt-2">
                    {siteData.benefits.map((benefit) => (
                        <div className="col-12 col-md-6 col-lg-4" key={benefit.title}>
                            <article className="card border-0 shadow-sm h-100">
                                <div className="card-body p-4 p-xl-5">
                                    <span className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary p-3 mb-4">
                                        <i
                                            className={`bi ${benefit.icon} fs-4`}
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <h3 className="h4 fw-bold">{benefit.title}</h3>
                                    <p className="text-body-secondary mb-0">
                                        {benefit.description}
                                    </p>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;

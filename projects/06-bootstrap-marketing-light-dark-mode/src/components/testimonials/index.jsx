import { marketingData } from "../../data/marketingData.js";
import SectionHeading from "../sectionHeading/index.jsx";

function Testimonials() {
    const { testimonials } = marketingData;

    return (
        <section className="container py-5 py-lg-6" id="stories" aria-labelledby="stories-title">
            <div className="row align-items-end justify-content-between g-4 mb-4 mb-lg-5">
                <div className="col-lg-8">
                    <SectionHeading
                        eyebrow={testimonials.eyebrow}
                        title={testimonials.title}
                        titleId="stories-title"
                        className="mb-0"
                    />
                </div>
                <div className="col-lg-auto">
                    <span className="badge rounded-3 d-inline-block text-wrap text-start bg-warning-subtle text-warning-emphasis border border-warning-subtle px-3 py-2">
                        <i className="bi bi-info-circle me-2" aria-hidden="true" />
                        {testimonials.note}
                    </span>
                </div>
            </div>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {testimonials.items.map((item) => (
                    <div className="col" key={item.name}>
                        <figure className="card h-100 rounded-4 shadow-sm mb-0">
                            <div className="card-body p-4 d-flex flex-column">
                                <i
                                    className="bi bi-quote display-5 text-primary lh-1 mb-3"
                                    aria-hidden="true"
                                />
                                <blockquote className="fs-5 flex-grow-1 mb-4">
                                    “{item.quote}”
                                </blockquote>
                                <figcaption className="d-flex align-items-center gap-3 border-top pt-3">
                                    <span
                                        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary fw-semibold"
                                        style={{ width: "2.75rem", height: "2.75rem" }}
                                        aria-hidden="true"
                                    >
                                        {item.initials}
                                    </span>
                                    <span>
                                        <span className="d-block fw-semibold">{item.name}</span>
                                        <span className="d-block small text-body-secondary">
                                            {item.role}
                                        </span>
                                    </span>
                                </figcaption>
                            </div>
                        </figure>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Testimonials;

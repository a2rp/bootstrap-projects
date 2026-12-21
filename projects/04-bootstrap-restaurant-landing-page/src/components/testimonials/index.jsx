import testimonialData from "../../data/testimonialData";
import SectionHeading from "../sectionHeading";

function Testimonials() {
    return (
        <section className="bg-body-tertiary py-5" aria-label="Guest notes">
            <div className="container">
                <SectionHeading
                    eyebrow="Around the table"
                    title="Good evenings stay with you."
                    description="A few sample guest notes for this restaurant concept."
                />
                <div className="row row-cols-1 row-cols-lg-3 g-3">
                    {testimonialData.map((testimonial) => (
                        <div className="col" key={testimonial.id}>
                            <figure className="card h-100 shadow-sm mb-0">
                                <div className="card-body d-flex flex-column">
                                    <div
                                        className="text-warning mb-3"
                                        aria-label={`${testimonial.rating} out of 5 stars`}
                                    >
                                        {Array.from({ length: testimonial.rating }, (_, index) => (
                                            <i
                                                className="bi bi-star-fill me-1"
                                                aria-hidden="true"
                                                key={index}
                                            />
                                        ))}
                                    </div>
                                    <blockquote className="blockquote fs-6 flex-grow-1">
                                        <p>“{testimonial.quote}”</p>
                                    </blockquote>
                                    <figcaption className="blockquote-footer mb-0">
                                        <span className="fw-semibold text-body">
                                            {testimonial.name}
                                        </span>
                                        <span className="d-block small">{testimonial.detail}</span>
                                    </figcaption>
                                </div>
                            </figure>
                        </div>
                    ))}
                </div>
                <p className="small text-body-secondary mt-3 mb-0">
                    These reviews and names are fictional sample content, not verified customer
                    feedback.
                </p>
            </div>
        </section>
    );
}

export default Testimonials;

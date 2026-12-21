import SectionHeading from "../sectionHeading/index.jsx";

function ProductHighlights({ product }) {
    const highlights = [
        { icon: "bi-truck", title: "Thoughtful delivery", description: product.shipping },
        { icon: "bi-arrow-repeat", title: "Take your time", description: product.returns },
        { icon: "bi-shield-check", title: "Made to keep", description: product.warranty },
    ];

    return (
        <section
            className="py-5 bg-body-tertiary"
            id="details"
            aria-labelledby="product-highlights-title"
        >
            <div className="container py-lg-4">
                <SectionHeading
                    eyebrow="The details"
                    title="Good sound. Good to know."
                    description="A few considered details make Studio One easy to live with, from the first listen to the everyday routine."
                    id="product-highlights-title"
                />
                <div className="row g-3 g-lg-4 mt-2">
                    {highlights.map((highlight) => (
                        <div className="col-md-4" key={highlight.title}>
                            <article className="card border h-100 rounded-4">
                                <div className="card-body p-4 p-lg-5">
                                    <span
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary mb-4"
                                        style={{ width: "3rem", height: "3rem" }}
                                        aria-hidden="true"
                                    >
                                        <i className={`bi ${highlight.icon} fs-4`} />
                                    </span>
                                    <h3 className="h5 fw-semibold">{highlight.title}</h3>
                                    <p className="text-body-secondary mb-0">
                                        {highlight.description}
                                    </p>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
                <div className="row g-3 mt-3" aria-label="Product features">
                    {product.features.map((feature) => (
                        <div className="col-sm-6 col-lg-3" key={feature}>
                            <div className="d-flex align-items-start gap-2 h-100 border rounded-3 bg-body p-3">
                                <i
                                    className="bi bi-check-circle-fill text-success mt-1"
                                    aria-hidden="true"
                                />
                                <span className="small fw-medium">{feature}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ProductHighlights;

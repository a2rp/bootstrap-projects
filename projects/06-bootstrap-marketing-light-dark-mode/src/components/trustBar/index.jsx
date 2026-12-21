import { marketingData } from "../../data/marketingData.js";

function TrustBar() {
    const { trustBar } = marketingData;

    return (
        <section
            className="border-top border-bottom bg-body-tertiary"
            aria-label={trustBar.eyebrow}
        >
            <div className="container py-4 py-lg-5">
                <p className="small fw-semibold text-uppercase text-body-secondary text-center mb-4">
                    {trustBar.eyebrow}
                </p>
                <div className="row row-cols-1 row-cols-md-3 g-3">
                    {trustBar.items.map((item) => (
                        <div className="col" key={item.label}>
                            <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3 h-100 px-lg-4">
                                <span
                                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary p-3"
                                    aria-hidden="true"
                                >
                                    <i className={`bi ${item.icon} fs-4`} />
                                </span>
                                <div>
                                    <p className="fw-semibold mb-1">{item.value}</p>
                                    <p className="small text-body-secondary mb-0">{item.label}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TrustBar;

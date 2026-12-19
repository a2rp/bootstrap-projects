const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
});

const PricingCard = ({ plan, billingPeriod }) => {
    const price = billingPeriod === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
    const yearlyTotal = price * 12;

    return (
        <article
            className={`card h-100 ${plan.popular ? "border-primary shadow-lg" : "shadow-sm"}`}
            aria-labelledby={`${plan.id}-title`}
        >
            <div className="card-body d-flex flex-column p-4 p-xl-5">
                <div className="mb-3">
                    {plan.popular && (
                        <span className="badge text-bg-primary text-uppercase">
                            Most popular
                        </span>
                    )}
                    {!plan.popular && (
                        <span className="badge invisible" aria-hidden="true">
                            Most popular
                        </span>
                    )}
                </div>
                <h3 className="h4 fw-bold" id={`${plan.id}-title`}>
                    {plan.name}
                </h3>
                <p className="text-body-secondary">{plan.description}</p>
                <div className="mb-1">
                    <span className="display-5 fw-bold">
                        {price === 0 ? "Free" : currency.format(price)}
                    </span>
                    {price > 0 && (
                        <span className="text-body-secondary"> / member / month</span>
                    )}
                </div>
                <p className="small text-body-secondary mb-4">
                    {price === 0
                        ? plan.billingNote
                        : billingPeriod === "yearly"
                          ? `Billed ${currency.format(yearlyTotal)} per member, yearly`
                          : "Billed monthly per member"}
                </p>
                <a
                    className={`btn ${plan.popular ? "btn-primary" : "btn-outline-primary"} w-100 mb-4`}
                    href="#get-started"
                >
                    {plan.ctaLabel}
                    <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                </a>
                <p className="small fw-semibold text-uppercase text-body-secondary">
                    Plan includes
                </p>
                <ul className="list-unstyled d-grid gap-3 mb-0">
                    {plan.features.map((feature) => (
                        <li className="d-flex gap-2" key={feature}>
                            <i className="bi bi-check-circle-fill text-success mt-1" aria-hidden="true" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
};

export default PricingCard;

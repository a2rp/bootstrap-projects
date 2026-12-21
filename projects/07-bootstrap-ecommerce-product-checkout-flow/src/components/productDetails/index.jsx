import { siteData } from "../../data/siteData.js";

const money = (amount, currency) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);

function ProductDetails({ product, bundleId, onBundleChange, quantity, onQuantityChange, onAdd }) {
    const activeBundle =
        product.bundleOptions.find((option) => option.id === bundleId) || product.bundleOptions[0];
    const currentPrice = product.price + activeBundle.price;

    return (
        <div>
            <p className="small text-uppercase fw-semibold text-primary mb-3">{product.eyebrow}</p>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="badge rounded-pill text-bg-light border">{product.category}</span>
                <span
                    className="small text-body-secondary"
                    aria-label={`${product.rating} out of 5, sample rating`}
                >
                    <i className="bi bi-star-fill text-warning me-1" aria-hidden="true" />
                    {product.rating}{" "}
                    <span className="text-body-tertiary">
                        ({product.reviewCount} sample reviews)
                    </span>
                </span>
            </div>
            <h1 className="display-5 fw-semibold mb-3" id="product-title">
                {product.name}
            </h1>
            <p className="lead text-body-secondary mb-4">{product.description}</p>
            <div className="d-flex align-items-baseline gap-3 mb-2" aria-live="polite">
                <span className="h2 fw-semibold mb-0">{money(currentPrice, product.currency)}</span>
                {product.compareAtPrice > currentPrice ? (
                    <span className="text-body-secondary text-decoration-line-through">
                        {money(product.compareAtPrice, product.currency)}
                    </span>
                ) : null}
            </div>
            <p className="small text-body-secondary mb-4">
                Tax included. Shipping calculated at checkout.
            </p>

            <fieldset className="mb-4">
                <legend className="form-label fw-semibold">Finish</legend>
                <button
                    className="btn btn-outline-secondary rounded-pill active"
                    type="button"
                    aria-pressed="true"
                    aria-label="Midnight navy finish selected"
                >
                    <span
                        className="d-inline-block rounded-circle bg-dark border me-2 align-middle"
                        style={{ width: "1rem", height: "1rem" }}
                        aria-hidden="true"
                    />
                    {product.finish}
                </button>
                <p className="form-text">Studio One is shown in its midnight navy finish.</p>
            </fieldset>

            <fieldset className="mb-4">
                <legend className="form-label fw-semibold">Choose your set</legend>
                <div className="row g-2">
                    {product.bundleOptions.map((bundle) => {
                        const inputId = `bundle-${bundle.id}`;
                        const selected = bundle.id === bundleId;

                        return (
                            <div className="col-sm-6" key={bundle.id}>
                                <input
                                    className="btn-check"
                                    type="radio"
                                    name="product-bundle"
                                    id={inputId}
                                    value={bundle.id}
                                    checked={selected}
                                    onChange={() => onBundleChange(bundle.id)}
                                />
                                <label
                                    className={`btn btn-outline-secondary w-100 h-100 text-start p-3 ${selected ? "active" : ""}`}
                                    htmlFor={inputId}
                                >
                                    <span className="d-block fw-semibold">{bundle.label}</span>
                                    <span className="small text-body-secondary">
                                        {bundle.price
                                            ? `Add ${money(bundle.price, product.currency)}`
                                            : "Included"}
                                    </span>
                                </label>
                            </div>
                        );
                    })}
                </div>
            </fieldset>

            <div className="d-flex flex-wrap align-items-end gap-3 mb-3">
                <div>
                    <label className="form-label fw-semibold" htmlFor="product-quantity">
                        Quantity
                    </label>
                    <div className="input-group" style={{ maxWidth: "9rem" }}>
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                        >
                            <i className="bi bi-dash-lg" aria-hidden="true" />
                        </button>
                        <input
                            className="form-control text-center"
                            id="product-quantity"
                            type="number"
                            min="1"
                            max={product.stockCount}
                            value={quantity}
                            onChange={(event) =>
                                onQuantityChange(
                                    Math.min(
                                        product.stockCount,
                                        Math.max(1, Number(event.target.value) || 1),
                                    ),
                                )
                            }
                        />
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                                onQuantityChange(Math.min(product.stockCount, quantity + 1))
                            }
                        >
                            <i className="bi bi-plus-lg" aria-hidden="true" />
                        </button>
                    </div>
                </div>
                <button
                    className="btn btn-primary btn-lg rounded-pill px-4 flex-grow-1"
                    type="button"
                    onClick={onAdd}
                >
                    <i className="bi bi-bag-plus me-2" aria-hidden="true" />
                    {siteData.actions.product}
                </button>
            </div>
            <p className="small text-body-secondary mb-4">
                {product.stockCount} available in this demo
            </p>
            <div
                className="alert alert-light border d-flex gap-3 align-items-start mb-0"
                role="note"
            >
                <i className="bi bi-truck text-primary fs-5" aria-hidden="true" />
                <div>
                    <p className="fw-semibold mb-1">Complimentary delivery</p>
                    <p className="small text-body-secondary mb-0">{product.shipping}</p>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;

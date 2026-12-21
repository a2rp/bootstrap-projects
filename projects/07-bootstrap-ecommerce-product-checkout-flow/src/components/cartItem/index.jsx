const money = (amount, currency) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);

function CartItem({ item, onQuantityChange, onRemove }) {
    return (
        <article
            className="d-flex gap-3 border-bottom pb-3 mb-3"
            aria-label={`${item.name}, ${item.bundleLabel}`}
        >
            <img
                className="rounded-3 bg-body-tertiary object-fit-cover flex-shrink-0"
                src={item.image}
                alt={item.imageAlt}
                width="88"
                height="88"
            />
            <div className="flex-grow-1">
                <div className="d-flex justify-content-between gap-2">
                    <div>
                        <h3 className="h6 fw-semibold mb-1">{item.name}</h3>
                        <p className="small text-body-secondary mb-1">
                            {item.finish} · {item.bundleLabel}
                        </p>
                        <p className="small mb-2">{money(item.unitPrice, item.currency)} each</p>
                    </div>
                    <button
                        className="btn btn-sm btn-link link-secondary align-self-start p-1"
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                    >
                        <i className="bi bi-trash3" aria-hidden="true" />
                    </button>
                </div>
                <div className="d-flex align-items-center justify-content-between gap-3">
                    <div className="input-group input-group-sm" style={{ maxWidth: "7.5rem" }}>
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() =>
                                onQuantityChange(item.id, Math.max(1, item.quantity - 1))
                            }
                        >
                            <i className="bi bi-dash-lg" aria-hidden="true" />
                        </button>
                        <input
                            className="form-control text-center"
                            type="number"
                            min="1"
                            max="99"
                            value={item.quantity}
                            aria-label={`${item.name} quantity`}
                            onChange={(event) => onQuantityChange(item.id, event.target.value)}
                        />
                        <button
                            className="btn btn-outline-secondary"
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                        >
                            <i className="bi bi-plus-lg" aria-hidden="true" />
                        </button>
                    </div>
                    <span className="fw-semibold" aria-label="Line total">
                        {money(item.unitPrice * item.quantity, item.currency)}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default CartItem;

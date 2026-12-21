import { useState } from "react";
import SectionHeading from "../sectionHeading/index.jsx";

const money = (amount, currency = "USD") =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);

function CheckoutForm({ items, subtotal, onOrderComplete }) {
    const [confirmation, setConfirmation] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!event.currentTarget.reportValidity()) {
            return;
        }

        const orderNumber = `NL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        setConfirmation(orderNumber);
        onOrderComplete();
        event.currentTarget.reset();
    }

    return (
        <section className="py-5" id="checkout" aria-labelledby="checkout-title">
            <div className="container py-lg-4">
                <SectionHeading
                    eyebrow="A simple checkout demo"
                    title="Almost yours."
                    description="Enter sample contact and delivery details to see the confirmation state. This frontend demo does not place a real order or collect payment."
                    id="checkout-title"
                />
                {confirmation ? (
                    <div
                        className="alert alert-success d-flex align-items-start gap-3 mt-4"
                        role="status"
                        aria-live="polite"
                    >
                        <i className="bi bi-check-circle-fill fs-4" aria-hidden="true" />
                        <div>
                            <h3 className="h5 alert-heading">Demo order created</h3>
                            <p className="mb-2">
                                Your sample confirmation number is <strong>{confirmation}</strong>.
                            </p>
                            <p className="small mb-0">
                                No payment was taken and no order was sent to a server.
                            </p>
                        </div>
                    </div>
                ) : null}
                <div className="row g-4 g-lg-5 mt-1">
                    <div className="col-lg-7">
                        <form className="card border rounded-4" onSubmit={handleSubmit}>
                            <div className="card-body p-4 p-lg-5">
                                <h3 className="h4 fw-semibold mb-1">Delivery details</h3>
                                <p className="text-body-secondary mb-4">
                                    Use fictional information for this demonstration.
                                </p>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label
                                            className="form-label fw-medium"
                                            htmlFor="checkout-name"
                                        >
                                            Full name
                                        </label>
                                        <input
                                            className="form-control"
                                            id="checkout-name"
                                            name="name"
                                            autoComplete="name"
                                            required
                                            minLength="2"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label
                                            className="form-label fw-medium"
                                            htmlFor="checkout-email"
                                        >
                                            Email address
                                        </label>
                                        <input
                                            className="form-control"
                                            id="checkout-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label
                                            className="form-label fw-medium"
                                            htmlFor="checkout-address"
                                        >
                                            Street address
                                        </label>
                                        <input
                                            className="form-control"
                                            id="checkout-address"
                                            name="address"
                                            autoComplete="street-address"
                                            required
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <label
                                            className="form-label fw-medium"
                                            htmlFor="checkout-city"
                                        >
                                            City
                                        </label>
                                        <input
                                            className="form-control"
                                            id="checkout-city"
                                            name="city"
                                            autoComplete="address-level2"
                                            required
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <label
                                            className="form-label fw-medium"
                                            htmlFor="checkout-postal"
                                        >
                                            Postal code
                                        </label>
                                        <input
                                            className="form-control"
                                            id="checkout-postal"
                                            name="postalCode"
                                            autoComplete="postal-code"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="alert alert-warning mt-4 mb-0" role="note">
                                    <i className="bi bi-info-circle me-2" aria-hidden="true" />
                                    Demo only. Do not enter real personal or payment information.
                                    Payment fields and payment processing are not included.
                                </div>
                            </div>
                            <div className="card-footer bg-transparent border-0 px-4 px-lg-5 pb-4 pb-lg-5">
                                <button
                                    className="btn btn-primary btn-lg rounded-pill w-100"
                                    type="submit"
                                    disabled={!items.length}
                                >
                                    Place demo order{" "}
                                    <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                                </button>
                                {!items.length ? (
                                    <p className="small text-body-secondary text-center mt-2 mb-0">
                                        Add the headphones to your bag before continuing.
                                    </p>
                                ) : null}
                            </div>
                        </form>
                    </div>
                    <div className="col-lg-5">
                        <aside
                            className="card bg-body-tertiary border-0 rounded-4"
                            aria-label="Order summary"
                        >
                            <div className="card-body p-4 p-lg-5">
                                <h3 className="h5 fw-semibold mb-4">Your order</h3>
                                {items.length ? (
                                    <ul className="list-unstyled d-grid gap-3 mb-4">
                                        {items.map((item) => (
                                            <li
                                                className="d-flex justify-content-between gap-3"
                                                key={item.id}
                                            >
                                                <span className="small">
                                                    {item.name}{" "}
                                                    <span className="text-body-secondary">
                                                        x {item.quantity}
                                                    </span>
                                                    <span className="d-block text-body-secondary">
                                                        {item.bundleLabel}
                                                    </span>
                                                </span>
                                                <span className="small fw-semibold text-nowrap">
                                                    {money(
                                                        item.unitPrice * item.quantity,
                                                        item.currency,
                                                    )}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-body-secondary">Your bag is empty.</p>
                                )}
                                <div className="border-top pt-3 d-flex justify-content-between fw-semibold">
                                    <span>Subtotal</span>
                                    <span>{money(subtotal)}</span>
                                </div>
                                <p className="small text-body-secondary mt-2 mb-0">
                                    Sample totals only. Shipping and tax are not calculated.
                                </p>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CheckoutForm;

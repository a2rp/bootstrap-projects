import CartItem from "../cartItem/index.jsx";
import { siteData } from "../../data/siteData.js";

const money = (amount, currency = "USD") =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);

function CartOffcanvas({ items, subtotal, onQuantityChange, onRemove, onClose }) {
    return (
        <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="northline-cart"
            aria-labelledby="northline-cart-title"
            aria-describedby="northline-cart-summary"
        >
            <div className="offcanvas-header border-bottom">
                <div>
                    <p className="small text-uppercase fw-semibold text-primary mb-1">
                        Northline Audio
                    </p>
                    <h2 className="offcanvas-title h4 mb-0" id="northline-cart-title">
                        Your bag
                    </h2>
                </div>
                <button
                    className="btn-close"
                    type="button"
                    data-bs-dismiss="offcanvas"
                    aria-label="Close bag"
                />
            </div>
            <div className="offcanvas-body d-flex flex-column">
                {items.length ? (
                    <>
                        <ul
                            className="list-unstyled d-flex flex-column gap-3 mb-4"
                            aria-label="Items in your bag"
                        >
                            {items.map((item) => (
                                <li key={item.id}>
                                    <CartItem
                                        item={item}
                                        onQuantityChange={onQuantityChange}
                                        onRemove={onRemove}
                                    />
                                </li>
                            ))}
                        </ul>
                        <div className="border-top pt-3 mt-auto" id="northline-cart-summary">
                            <div className="d-flex justify-content-between align-items-center fw-semibold mb-2">
                                <span>Subtotal</span>
                                <span>{money(subtotal, items[0]?.currency)}</span>
                            </div>
                            <p className="small text-body-secondary mb-3">
                                Taxes and delivery are shown in this demo checkout. No payment is
                                collected.
                            </p>
                            <a
                                className="btn btn-primary btn-lg w-100 rounded-pill"
                                href="#checkout"
                                onClick={onClose}
                            >
                                {siteData.actions.checkout}
                                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                            </a>
                            <button
                                className="btn btn-link w-100 mt-2 text-body-secondary"
                                type="button"
                                data-bs-dismiss="offcanvas"
                            >
                                Continue shopping
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center my-auto py-5">
                        <span
                            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-body-tertiary mb-3"
                            style={{ width: "4rem", height: "4rem" }}
                            aria-hidden="true"
                        >
                            <i className="bi bi-bag fs-3 text-body-secondary" />
                        </span>
                        <h3 className="h5">Your bag is waiting</h3>
                        <p className="text-body-secondary">
                            Add Studio One to see your order summary here.
                        </p>
                        <button
                            className="btn btn-outline-dark rounded-pill"
                            type="button"
                            data-bs-dismiss="offcanvas"
                        >
                            Continue shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CartOffcanvas;

import { useState } from "react";

const CheckoutModal = ({ onPlaceOrder }) => {
    const [orderComplete, setOrderComplete] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        onPlaceOrder();
        setOrderComplete(true);
    };

    return (
        <div className="modal fade" id="checkoutModal" tabIndex="-1" aria-labelledby="checkoutModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div>
                            <h2 className="modal-title h5 fw-bold" id="checkoutModalLabel">
                                {orderComplete ? "Order confirmed" : "Checkout"}
                            </h2>
                            {!orderComplete && <p className="small text-secondary mb-0">Demo checkout · no payment is collected</p>}
                        </div>
                        <button className="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close checkout" />
                    </div>
                    {orderComplete ? (
                        <div className="modal-body">
                            <div className="alert alert-success mb-0" role="status">
                                Your demo order is confirmed. This project does not process payments or send orders.
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="checkoutName">Full name</label>
                                    <input className="form-control" id="checkoutName" name="name" autoComplete="name" required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="checkoutEmail">Email address</label>
                                    <input className="form-control" id="checkoutEmail" type="email" name="email" autoComplete="email" required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="checkoutAddress">Delivery address</label>
                                    <input className="form-control" id="checkoutAddress" name="address" autoComplete="street-address" required />
                                </div>
                                <div className="row g-3">
                                    <div className="col-7">
                                        <label className="form-label" htmlFor="checkoutCity">City</label>
                                        <input className="form-control" id="checkoutCity" name="city" autoComplete="address-level2" required />
                                    </div>
                                    <div className="col-5">
                                        <label className="form-label" htmlFor="checkoutPostal">Postal code</label>
                                        <input className="form-control" id="checkoutPostal" name="postal" autoComplete="postal-code" required />
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-outline-secondary" type="button" data-bs-dismiss="modal">Keep shopping</button>
                                <button className="btn btn-dark" type="submit">Place demo order</button>
                            </div>
                        </form>
                    )}
                    {orderComplete && (
                        <div className="modal-footer">
                            <button className="btn btn-dark" type="button" data-bs-dismiss="modal">Done</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CheckoutModal;

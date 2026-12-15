const CartOffcanvas = ({ items, onUpdateQuantity }) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <aside
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="shoppingCart"
            aria-labelledby="shoppingCartLabel"
        >
            <div className="offcanvas-header border-bottom">
                <div>
                    <h2 className="offcanvas-title h5 fw-bold" id="shoppingCartLabel">Your bag</h2>
                    <p className="small text-secondary mb-0">{items.reduce((count, item) => count + item.quantity, 0)} items</p>
                </div>
                <button className="btn-close" type="button" data-bs-dismiss="offcanvas" aria-label="Close bag" />
            </div>
            <div className="offcanvas-body d-flex flex-column">
                {items.length === 0 ? (
                    <div className="text-center my-auto py-5">
                        <p className="display-6 mb-2" aria-hidden="true">□</p>
                        <h3 className="h5 fw-bold">Your bag is taking a breather.</h3>
                        <p className="text-secondary">Add something useful and it will show up here.</p>
                        <button className="btn btn-dark" type="button" data-bs-dismiss="offcanvas">Keep browsing</button>
                    </div>
                ) : (
                    <>
                        <div className="vstack gap-3">
                            {items.map((item) => (
                                <article className="d-flex gap-3" key={item.id}>
                                    <img
                                        className="rounded object-fit-cover"
                                        src={item.image}
                                        alt={item.imageAlt}
                                        width="84"
                                        height="84"
                                    />
                                    <div className="flex-grow-1">
                                        <div className="d-flex justify-content-between gap-2">
                                            <h3 className="h6 fw-semibold mb-1">{item.name}</h3>
                                            <span className="small fw-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                        <p className="small text-secondary mb-2">${item.price.toFixed(2)} each</p>
                                        <div className="btn-group btn-group-sm" role="group" aria-label={`Quantity for ${item.name}`}>
                                            <button className="btn btn-outline-secondary" type="button" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} aria-label={`Remove one ${item.name}`}>−</button>
                                            <span className="btn btn-outline-secondary disabled" aria-live="polite">{item.quantity}</span>
                                            <button className="btn btn-outline-secondary" type="button" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} aria-label={`Add one ${item.name}`}>+</button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div className="mt-auto pt-4">
                            <div className="d-flex justify-content-between border-top pt-3 mb-2">
                                <span className="fw-semibold">Subtotal</span>
                                <span className="fw-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <p className="small text-secondary">Delivery and taxes are calculated at checkout.</p>
                            <button
                                className="btn btn-dark btn-lg w-100"
                                type="button"
                                data-bs-toggle="modal"
                                data-bs-target="#checkoutModal"
                                data-bs-dismiss="offcanvas"
                            >
                                Continue to checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </aside>
    );
};

export default CartOffcanvas;

import { useEffect, useRef } from "react";
import Toast from "bootstrap/js/dist/toast.js";

function CartToast({ notice, onOpenCart }) {
    const toastRef = useRef(null);

    useEffect(() => {
        if (!notice || !toastRef.current) {
            return undefined;
        }

        const toast = Toast.getOrCreateInstance(toastRef.current, { autohide: true, delay: 4500 });
        toast.show();

        return () => toast.hide();
    }, [notice]);

    return (
        <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1090 }}>
            <div
                className="toast border-0 shadow"
                role="status"
                aria-live="polite"
                aria-atomic="true"
                ref={toastRef}
            >
                <div className="toast-header">
                    <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success me-2"
                        style={{ width: "1.5rem", height: "1.5rem" }}
                        aria-hidden="true"
                    >
                        <i className="bi bi-check-lg small" />
                    </span>
                    <strong className="me-auto">Added to your bag</strong>
                    <small>Just now</small>
                    <button
                        className="btn-close ms-2"
                        type="button"
                        data-bs-dismiss="toast"
                        aria-label="Dismiss notification"
                    />
                </div>
                <div className="toast-body d-flex align-items-center justify-content-between gap-3">
                    <span>{notice || "Your selection is in your bag."}</span>
                    <button
                        className="btn btn-sm btn-outline-dark flex-shrink-0"
                        type="button"
                        onClick={onOpenCart}
                    >
                        View bag
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartToast;

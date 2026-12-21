import { useEffect, useState } from "react";

const blankProduct = {
    name: "",
    sku: "",
    vendor: "",
    category: "Home & Living",
    price: "",
    stock: "",
    reorderAt: "8",
    status: "Active",
    icon: "bi-box-seam",
};

export default function ProductModal({ show, product, categories, vendors, onClose, onSave }) {
    const [form, setForm] = useState(() =>
        product ? { ...product } : { ...blankProduct, vendor: vendors[0] || "" },
    );
    useEffect(() => {
        if (!show) return undefined;
        const closeOnEscape = (event) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", closeOnEscape);
        document.body.classList.add("modal-open");
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            document.body.classList.remove("modal-open");
        };
    }, [show, onClose]);
    if (!show) return null;

    const update = (event) =>
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    const submit = (event) => {
        event.preventDefault();
        onSave({
            ...form,
            price: Number(form.price),
            stock: Number(form.stock),
            reorderAt: Number(form.reorderAt),
        });
    };

    return (
        <div
            className="modal d-block"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content border-0 shadow-lg">
                    <div className="modal-header">
                        <div>
                            <h2 id="product-modal-title" className="modal-title fs-5 fw-bold">
                                {product ? "Edit product" : "Add product"}
                            </h2>
                            <p className="small text-body-secondary mb-0">
                                Changes are saved in this browser for the demo.
                            </p>
                        </div>
                        <button
                            className="btn-close"
                            type="button"
                            aria-label="Close product form"
                            onClick={onClose}
                        />
                    </div>
                    <form onSubmit={submit}>
                        <div className="modal-body">
                            <div className="row g-3">
                                <div className="col-md-8">
                                    <label className="form-label" htmlFor="product-name">
                                        Product name <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        className="form-control"
                                        id="product-name"
                                        name="name"
                                        value={form.name}
                                        onChange={update}
                                        required
                                        maxLength="80"
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="product-sku">
                                        SKU <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        className="form-control"
                                        id="product-sku"
                                        name="sku"
                                        value={form.sku}
                                        onChange={update}
                                        required
                                        maxLength="24"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="product-vendor-name">
                                        Vendor <span className="text-danger">*</span>
                                    </label>
                                    <select
                                        className="form-select"
                                        id="product-vendor-name"
                                        name="vendor"
                                        value={form.vendor}
                                        onChange={update}
                                        required
                                    >
                                        {vendors.map((vendor) => (
                                            <option key={vendor}>{vendor}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="product-category-name">
                                        Category
                                    </label>
                                    <select
                                        className="form-select"
                                        id="product-category-name"
                                        name="category"
                                        value={form.category}
                                        onChange={update}
                                    >
                                        {categories.map((category) => (
                                            <option key={category}>{category}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="product-price">
                                        Price
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">$</span>
                                        <input
                                            className="form-control"
                                            id="product-price"
                                            name="price"
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={form.price}
                                            onChange={update}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="product-stock-count">
                                        Stock quantity
                                    </label>
                                    <input
                                        className="form-control"
                                        id="product-stock-count"
                                        name="stock"
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={form.stock}
                                        onChange={update}
                                        required
                                    />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label" htmlFor="product-reorder-level">
                                        Reorder threshold
                                    </label>
                                    <input
                                        className="form-control"
                                        id="product-reorder-level"
                                        name="reorderAt"
                                        type="number"
                                        min="0"
                                        step="1"
                                        value={form.reorderAt}
                                        onChange={update}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                className="btn btn-outline-secondary"
                                type="button"
                                onClick={onClose}
                            >
                                Cancel
                            </button>
                            <button className="btn btn-primary" type="submit">
                                <i className="bi bi-check2 me-1" aria-hidden="true" />
                                {product ? "Save changes" : "Add product"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

import { getStockState } from "../../data/inventoryData.js";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const stockTone = { "In stock": "success", "Low stock": "warning", "Out of stock": "danger" };

export default function ProductTable({ products, onEdit, onStockChange }) {
    return (
        <div className="table-responsive">
            <table className="table table-hover mb-0">
                <thead>
                    <tr>
                        <th scope="col" className="ps-3 ps-xl-4">
                            Product
                        </th>
                        <th scope="col">Vendor</th>
                        <th scope="col" className="d-none d-md-table-cell">
                            Category
                        </th>
                        <th scope="col">Stock</th>
                        <th scope="col">Price</th>
                        <th scope="col">Availability</th>
                        <th scope="col" className="pe-3 pe-xl-4">
                            Action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => {
                        const stockState = getStockState(product);
                        return (
                            <tr key={product.id}>
                                <td className="ps-3 ps-xl-4">
                                    <div className="d-flex align-items-center gap-3">
                                        <span className="product-thumb">
                                            <i
                                                className={`bi ${product.icon || "bi-box"} fs-5`}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="d-block fw-semibold text-nowrap">
                                                {product.name}
                                            </span>
                                            <span className="d-block small text-body-secondary">
                                                SKU {product.sku}
                                            </span>
                                        </span>
                                    </div>
                                </td>
                                <td className="text-nowrap">{product.vendor}</td>
                                <td className="d-none d-md-table-cell text-body-secondary">
                                    {product.category}
                                </td>
                                <td>
                                    <label
                                        className="visually-hidden"
                                        htmlFor={`stock-${product.id}`}
                                    >
                                        Stock quantity for {product.name}
                                    </label>
                                    <input
                                        id={`stock-${product.id}`}
                                        className="form-control form-control-sm"
                                        type="number"
                                        min="0"
                                        max="9999"
                                        value={product.stock}
                                        onChange={(event) =>
                                            onStockChange(product.id, event.target.value)
                                        }
                                        style={{ width: 76 }}
                                    />
                                </td>
                                <td className="fw-semibold text-nowrap">
                                    {currency.format(product.price)}
                                </td>
                                <td>
                                    <span
                                        className={`status-pill bg-${stockTone[stockState]}-subtle text-${stockTone[stockState]}-emphasis`}
                                    >
                                        <i
                                            className="bi bi-circle-fill"
                                            style={{ fontSize: "0.4rem" }}
                                            aria-hidden="true"
                                        />
                                        {stockState}
                                    </span>
                                </td>
                                <td className="pe-3 pe-xl-4">
                                    <button
                                        className="btn btn-sm btn-outline-secondary"
                                        type="button"
                                        aria-label={`Edit ${product.name}`}
                                        onClick={() => onEdit(product)}
                                    >
                                        <i className="bi bi-pencil" aria-hidden="true" />
                                        <span className="d-none d-xl-inline ms-2">Edit</span>
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

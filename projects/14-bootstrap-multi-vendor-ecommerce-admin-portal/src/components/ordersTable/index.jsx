import { orderStatuses } from "../../data/ordersData.js";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const statusClass = {
    Processing: "text-bg-warning",
    Shipped: "text-bg-primary",
    Delivered: "text-bg-success",
    Cancelled: "text-bg-secondary",
};

export default function OrdersTable({ orders, selectedIds, onSelectionChange, onStatusChange }) {
    const allSelected =
        orders.length > 0 && orders.every((order) => selectedIds.includes(order.id));
    const toggleAll = (checked) =>
        onSelectionChange(
            checked
                ? [...new Set([...selectedIds, ...orders.map((order) => order.id)])]
                : selectedIds.filter((id) => !orders.some((order) => order.id === id)),
        );
    const toggleOne = (id, checked) =>
        onSelectionChange(
            checked ? [...selectedIds, id] : selectedIds.filter((selectedId) => selectedId !== id),
        );

    return (
        <div className="table-responsive">
            <table className="table table-hover mb-0">
                <thead>
                    <tr>
                        <th scope="col" className="ps-3 ps-xl-4">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                aria-label="Select all visible orders"
                                checked={allSelected}
                                onChange={(event) => toggleAll(event.target.checked)}
                            />
                        </th>
                        <th scope="col">Order</th>
                        <th scope="col">Customer</th>
                        <th scope="col" className="d-none d-xl-table-cell">
                            Vendor
                        </th>
                        <th scope="col" className="d-none d-lg-table-cell">
                            Date
                        </th>
                        <th scope="col" className="d-none d-md-table-cell">
                            Payment
                        </th>
                        <th scope="col">Amount</th>
                        <th scope="col" className="pe-3 pe-xl-4">
                            Status
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <td className="ps-3 ps-xl-4">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    aria-label={`Select order ${order.id}`}
                                    checked={selectedIds.includes(order.id)}
                                    onChange={(event) => toggleOne(order.id, event.target.checked)}
                                />
                            </td>
                            <td>
                                <span className="d-block fw-semibold text-primary">
                                    #{order.id}
                                </span>
                                <span className="small text-body-secondary">
                                    {order.items} {order.items === 1 ? "item" : "items"}
                                </span>
                            </td>
                            <td>
                                <span className="d-block fw-semibold">{order.customer}</span>
                                <span className="small text-body-secondary">{order.email}</span>
                            </td>
                            <td className="d-none d-xl-table-cell text-body-secondary">
                                {order.vendor}
                            </td>
                            <td className="d-none d-lg-table-cell text-body-secondary text-nowrap">
                                {new Date(`${order.date}T12:00:00`).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                })}
                            </td>
                            <td className="d-none d-md-table-cell text-body-secondary">
                                {order.payment}
                            </td>
                            <td className="fw-semibold text-nowrap">
                                {currency.format(order.amount)}
                            </td>
                            <td className="pe-3 pe-xl-4">
                                <label className="visually-hidden" htmlFor={`status-${order.id}`}>
                                    Status for order {order.id}
                                </label>
                                <select
                                    id={`status-${order.id}`}
                                    className={`form-select form-select-sm border-0 fw-semibold ${statusClass[order.status]}`}
                                    style={{ minWidth: 118 }}
                                    value={order.status}
                                    onChange={(event) =>
                                        onStatusChange(order.id, event.target.value)
                                    }
                                >
                                    {orderStatuses.map((status) => (
                                        <option key={status}>{status}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

import { Link } from "react-router-dom";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const statusTone = {
    Processing: "warning",
    Shipped: "primary",
    Delivered: "success",
    Cancelled: "secondary",
};

export default function RecentOrders({ orders }) {
    return (
        <section className="dashboard-card overflow-hidden" aria-labelledby="recent-orders-title">
            <div className="d-flex align-items-center justify-content-between gap-3 px-3 px-xl-4 py-3 border-bottom">
                <div>
                    <h2 id="recent-orders-title" className="h5 fw-bold mb-1">
                        Recent orders
                    </h2>
                    <p className="small text-body-secondary mb-0">Latest marketplace activity</p>
                </div>
                <Link className="btn btn-sm btn-outline-primary" to="/orders">
                    All orders <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                </Link>
            </div>
            <div className="table-responsive">
                <table className="table mb-0">
                    <thead>
                        <tr>
                            <th scope="col" className="ps-3 ps-xl-4">
                                Order
                            </th>
                            <th scope="col">Customer</th>
                            <th scope="col" className="d-none d-md-table-cell">
                                Vendor
                            </th>
                            <th scope="col">Amount</th>
                            <th scope="col" className="pe-3 pe-xl-4">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.slice(0, 5).map((order) => (
                            <tr key={order.id}>
                                <td className="ps-3 ps-xl-4 fw-semibold text-primary">
                                    #{order.id}
                                </td>
                                <td>{order.customer}</td>
                                <td className="d-none d-md-table-cell text-body-secondary">
                                    {order.vendor}
                                </td>
                                <td className="fw-semibold">{currency.format(order.amount)}</td>
                                <td className="pe-3 pe-xl-4">
                                    <span
                                        className={`badge text-bg-${statusTone[order.status] || "secondary"}`}
                                    >
                                        {order.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

const statusTone = {
    Completed: "success",
    Pending: "warning",
    Refunded: "secondary",
};

const formatDate = (value) =>
    new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
        new Date(`${value}T12:00:00`),
    );
const formatAmount = (value) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export default function TransactionTable({ rows = [] }) {
    return (
        <div className="table-responsive">
            <table className="table align-middle mb-0">
                <thead className="table-light">
                    <tr>
                        <th scope="col" className="small text-uppercase text-secondary fw-semibold">
                            Order
                        </th>
                        <th scope="col" className="small text-uppercase text-secondary fw-semibold">
                            Customer
                        </th>
                        <th scope="col" className="small text-uppercase text-secondary fw-semibold">
                            Date
                        </th>
                        <th scope="col" className="small text-uppercase text-secondary fw-semibold">
                            Payment method
                        </th>
                        <th
                            scope="col"
                            className="small text-uppercase text-secondary fw-semibold text-end"
                        >
                            Amount
                        </th>
                        <th scope="col" className="small text-uppercase text-secondary fw-semibold">
                            Status
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((transaction) => (
                        <tr key={transaction.id}>
                            <td className="fw-semibold text-nowrap">#{transaction.id}</td>
                            <td>
                                <div className="d-flex align-items-center gap-2">
                                    <span
                                        className={`rounded-circle bg-${transaction.color}-subtle text-${transaction.color} d-inline-flex align-items-center justify-content-center fw-semibold small flex-shrink-0`}
                                        style={{ width: "36px", height: "36px" }}
                                    >
                                        {transaction.initials}
                                    </span>
                                    <span className="text-nowrap">
                                        <span className="d-block small fw-semibold">
                                            {transaction.customer}
                                        </span>
                                        <span
                                            className="d-block text-secondary"
                                            style={{ fontSize: "0.75rem" }}
                                        >
                                            {transaction.email}
                                        </span>
                                    </span>
                                </div>
                            </td>
                            <td className="text-secondary text-nowrap small">
                                {formatDate(transaction.date)}
                            </td>
                            <td className="text-secondary text-nowrap small">
                                {transaction.method}
                            </td>
                            <td className="text-end fw-semibold text-nowrap">
                                {formatAmount(transaction.amount)}
                            </td>
                            <td>
                                <span
                                    className={`badge rounded-pill text-bg-${statusTone[transaction.status]}`}
                                >
                                    {transaction.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                    {rows.length === 0 && (
                        <tr>
                            <td colSpan="6" className="text-center text-secondary py-5">
                                No transactions match your search.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

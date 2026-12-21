import { transactionStatuses } from "../../data/transactionsData.js";

export default function TransactionFilters({
    search = "",
    status = "All statuses",
    onSearchChange,
    onStatusChange,
}) {
    return (
        <div className="d-flex flex-column flex-md-row gap-2">
            <label className="input-group input-group-sm" style={{ minWidth: "220px" }}>
                <span className="input-group-text bg-white">
                    <i className="bi bi-search" aria-hidden="true" />
                </span>
                <input
                    className="form-control"
                    type="search"
                    value={search}
                    onChange={(event) => onSearchChange?.(event.target.value)}
                    placeholder="Search customer or order"
                    aria-label="Search transactions by customer or order"
                />
            </label>
            <label className="visually-hidden" htmlFor="transaction-status">
                Filter transactions by status
            </label>
            <select
                id="transaction-status"
                className="form-select form-select-sm w-auto"
                value={status}
                onChange={(event) => onStatusChange?.(event.target.value)}
            >
                {transactionStatuses.map((item) => (
                    <option key={item}>{item}</option>
                ))}
            </select>
        </div>
    );
}

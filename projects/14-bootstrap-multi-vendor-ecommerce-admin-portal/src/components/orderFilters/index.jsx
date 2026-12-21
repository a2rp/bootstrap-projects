export default function OrderFilters({
    search,
    onSearch,
    status,
    onStatusChange,
    period,
    onPeriodChange,
    onClear,
}) {
    return (
        <section className="dashboard-card p-3 mb-3" aria-label="Filter orders">
            <div className="row g-2 align-items-end">
                <div className="col-md-6 col-xl-5">
                    <label className="form-label small fw-semibold" htmlFor="order-search">
                        Search orders
                    </label>
                    <div className="input-group">
                        <span className="input-group-text bg-body">
                            <i className="bi bi-search" aria-hidden="true" />
                        </span>
                        <input
                            id="order-search"
                            className="form-control"
                            type="search"
                            placeholder="Order, customer, or vendor..."
                            value={search}
                            onChange={(event) => onSearch(event.target.value)}
                        />
                    </div>
                </div>
                <div className="col-sm-6 col-md-3 col-xl-3">
                    <label className="form-label small fw-semibold" htmlFor="order-status-filter">
                        Order status
                    </label>
                    <select
                        id="order-status-filter"
                        className="form-select"
                        value={status}
                        onChange={(event) => onStatusChange(event.target.value)}
                    >
                        <option value="All">All statuses</option>
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                    </select>
                </div>
                <div className="col-sm-6 col-md-3 col-xl-2">
                    <label className="form-label small fw-semibold" htmlFor="order-period-filter">
                        Order period
                    </label>
                    <select
                        id="order-period-filter"
                        className="form-select"
                        value={period}
                        onChange={(event) => onPeriodChange(event.target.value)}
                    >
                        <option value="all">Any time</option>
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                    </select>
                </div>
                <div className="col-xl-2 d-grid">
                    <button className="btn btn-outline-secondary" type="button" onClick={onClear}>
                        <i className="bi bi-arrow-counterclockwise me-1" aria-hidden="true" />
                        Clear filters
                    </button>
                </div>
            </div>
        </section>
    );
}

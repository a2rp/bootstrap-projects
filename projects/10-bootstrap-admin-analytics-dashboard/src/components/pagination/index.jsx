const pageSizes = [5, 10, 20];

export default function Pagination({ page, pageSize, totalItems, onPageChange, onPageSizeChange }) {
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
    const end = Math.min(page * pageSize, totalItems);

    return (
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 border-top px-3 py-3">
            <p className="small text-secondary mb-0">
                Showing{" "}
                <span className="fw-semibold text-dark">
                    {start}-{end}
                </span>{" "}
                of <span className="fw-semibold text-dark">{totalItems}</span> transactions
            </p>
            <div className="d-flex align-items-center gap-3">
                <label className="d-flex align-items-center gap-2 small text-secondary text-nowrap">
                    Rows
                    <select
                        className="form-select form-select-sm"
                        value={pageSize}
                        onChange={(event) => onPageSizeChange(Number(event.target.value))}
                        aria-label="Rows per page"
                    >
                        {pageSizes.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </label>
                <nav aria-label="Transaction pages">
                    <ul className="pagination pagination-sm mb-0">
                        <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                disabled={page <= 1}
                                onClick={() => onPageChange(page - 1)}
                                aria-label="Previous page"
                            >
                                <i className="bi bi-chevron-left" aria-hidden="true" />
                            </button>
                        </li>
                        {Array.from({ length: totalPages }, (_, index) => index + 1)
                            .slice(Math.max(0, page - 2), page + 1)
                            .map((number) => (
                                <li
                                    className={`page-item ${number === page ? "active" : ""}`}
                                    key={number}
                                >
                                    <button
                                        type="button"
                                        className="page-link"
                                        onClick={() => onPageChange(number)}
                                        aria-current={number === page ? "page" : undefined}
                                    >
                                        {number}
                                    </button>
                                </li>
                            ))}
                        <li className={`page-item ${page >= totalPages ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                disabled={page >= totalPages}
                                onClick={() => onPageChange(page + 1)}
                                aria-label="Next page"
                            >
                                <i className="bi bi-chevron-right" aria-hidden="true" />
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    );
}

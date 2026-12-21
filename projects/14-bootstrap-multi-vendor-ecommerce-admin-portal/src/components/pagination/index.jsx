export default function Pagination({
    currentPage,
    pageSize,
    totalItems,
    onPageChange,
    onPageSizeChange,
    itemLabel = "orders",
}) {
    const pageCount = Math.max(1, Math.ceil(totalItems / pageSize));
    const first = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const last = Math.min(currentPage * pageSize, totalItems);

    return (
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 px-3 px-xl-4 py-3 border-top">
            <span className="small text-body-secondary">
                Showing{" "}
                <strong className="text-body">
                    {first}-{last}
                </strong>{" "}
                of <strong className="text-body">{totalItems}</strong> {itemLabel}
            </span>
            <div className="d-flex flex-wrap align-items-center gap-3">
                <label className="small text-body-secondary d-flex align-items-center gap-2">
                    Rows per page
                    <select
                        className="form-select form-select-sm"
                        style={{ width: 76 }}
                        aria-label="Rows per page"
                        value={pageSize}
                        onChange={(event) => onPageSizeChange(Number(event.target.value))}
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                </label>
                <nav aria-label="Table pagination">
                    <ul className="pagination pagination-sm mb-0">
                        <li className={`page-item ${currentPage <= 1 ? "disabled" : ""}`}>
                            <button
                                className="page-link"
                                type="button"
                                aria-label="Previous page"
                                disabled={currentPage <= 1}
                                onClick={() => onPageChange(currentPage - 1)}
                            >
                                <i className="bi bi-chevron-left" aria-hidden="true" />
                            </button>
                        </li>
                        {Array.from({ length: pageCount }, (_, index) => index + 1)
                            .slice(
                                Math.max(0, Math.min(currentPage - 2, pageCount - 3)),
                                Math.max(3, Math.min(currentPage + 1, pageCount)),
                            )
                            .map((page) => (
                                <li
                                    className={`page-item ${page === currentPage ? "active" : ""}`}
                                    key={page}
                                >
                                    <button
                                        className="page-link"
                                        type="button"
                                        aria-current={page === currentPage ? "page" : undefined}
                                        aria-label={`Page ${page}`}
                                        onClick={() => onPageChange(page)}
                                    >
                                        {page}
                                    </button>
                                </li>
                            ))}
                        <li className={`page-item ${currentPage >= pageCount ? "disabled" : ""}`}>
                            <button
                                className="page-link"
                                type="button"
                                aria-label="Next page"
                                disabled={currentPage >= pageCount}
                                onClick={() => onPageChange(currentPage + 1)}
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

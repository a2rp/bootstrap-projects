const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages < 2) return null;

    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

    return (
        <nav aria-label="Story pages">
            <ul className="pagination justify-content-center flex-wrap gap-1 mb-0">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button
                        className="page-link rounded-pill px-3"
                        type="button"
                        aria-label="Go to previous page"
                        disabled={currentPage === 1}
                        onClick={() => onPageChange(currentPage - 1)}
                    >
                        <i className="bi bi-arrow-left me-2" aria-hidden="true" />
                        Previous
                    </button>
                </li>
                {pages.map((page) => (
                    <li className={`page-item ${page === currentPage ? "active" : ""}`} key={page}>
                        <button
                            className="page-link rounded-circle"
                            type="button"
                            aria-label={`Go to page ${page}`}
                            aria-current={page === currentPage ? "page" : undefined}
                            onClick={() => onPageChange(page)}
                        >
                            {page}
                        </button>
                    </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                    <button
                        className="page-link rounded-pill px-3"
                        type="button"
                        aria-label="Go to next page"
                        disabled={currentPage === totalPages}
                        onClick={() => onPageChange(currentPage + 1)}
                    >
                        Next
                        <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Pagination;

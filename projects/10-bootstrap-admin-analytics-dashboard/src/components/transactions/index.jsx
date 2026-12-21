import { useMemo, useState } from "react";
import { transactionsData } from "../../data/transactionsData.js";
import Pagination from "../pagination/index.jsx";
import TransactionFilters from "../transactionFilters/index.jsx";
import TransactionTable from "../transactionTable/index.jsx";

export default function Transactions({ search = "", onSearchChange }) {
    const [status, setStatus] = useState("All statuses");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);

    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return transactionsData.filter((transaction) => {
            const matchesQuery =
                !query ||
                [transaction.id, transaction.customer, transaction.email].some((value) =>
                    value.toLowerCase().includes(query),
                );
            const matchesStatus = status === "All statuses" || transaction.status === status;
            return matchesQuery && matchesStatus;
        });
    }, [search, status]);

    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
    const visiblePage = Math.min(page, pageCount);
    const rows = filtered.slice((visiblePage - 1) * pageSize, visiblePage * pageSize);

    const updateSearch = (value) => {
        setPage(1);
        onSearchChange?.(value);
    };

    const updateStatus = (value) => {
        setPage(1);
        setStatus(value);
    };

    const updatePageSize = (value) => {
        setPage(1);
        setPageSize(value);
    };

    return (
        <section
            id="transactions"
            className="card border-0 shadow-sm rounded-4 mb-4"
            aria-labelledby="transactions-title"
        >
            <div className="card-body p-0">
                <div className="d-flex flex-column flex-xl-row align-items-xl-center justify-content-between gap-3 p-3 p-xl-4">
                    <div>
                        <h2 id="transactions-title" className="h5 fw-bold mb-1">
                            Recent transactions
                        </h2>
                        <p className="small text-secondary mb-0">
                            Review and monitor your latest customer payments.
                        </p>
                    </div>
                    <TransactionFilters
                        search={search}
                        status={status}
                        onSearchChange={updateSearch}
                        onStatusChange={updateStatus}
                    />
                </div>
                <TransactionTable rows={rows} />
                <Pagination
                    page={visiblePage}
                    pageSize={pageSize}
                    totalItems={filtered.length}
                    onPageChange={setPage}
                    onPageSizeChange={updatePageSize}
                />
            </div>
        </section>
    );
}

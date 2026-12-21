import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import OrderFilters from "../../components/orderFilters/index.jsx";
import OrdersTable from "../../components/ordersTable/index.jsx";
import PageHeader from "../../components/pageHeader/index.jsx";
import Pagination from "../../components/pagination/index.jsx";
import { orderStatuses } from "../../data/ordersData.js";

const referenceTime = Date.now();

export default function Orders({ orders, updateOrderStatus, updateManyOrderStatuses }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get("q") || "";
    const [status, setStatus] = useState("All");
    const [period, setPeriod] = useState("all");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [selectedIds, setSelectedIds] = useState([]);
    const [bulkStatus, setBulkStatus] = useState("Shipped");

    const filteredOrders = useMemo(() => {
        const query = search.trim().toLowerCase();
        return orders.filter((order) => {
            const matchesQuery =
                !query ||
                [order.id, order.customer, order.email, order.vendor].some((value) =>
                    value.toLowerCase().includes(query),
                );
            const matchesStatus = status === "All" || order.status === status;
            const ageDays =
                (referenceTime - new Date(`${order.date}T23:59:59`).getTime()) / 86400000;
            const matchesPeriod = period === "all" || (ageDays >= -1 && ageDays <= Number(period));
            return matchesQuery && matchesStatus && matchesPeriod;
        });
    }, [orders, search, status, period]);

    const pageCount = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
    const visibleOrders = filteredOrders.slice((page - 1) * pageSize, page * pageSize);
    const changeSearch = (value) => {
        const next = new URLSearchParams(searchParams);
        if (value) next.set("q", value);
        else next.delete("q");
        setSearchParams(next, { replace: true });
        setPage(1);
        setSelectedIds([]);
    };
    const changeStatus = (value) => {
        setStatus(value);
        setPage(1);
        setSelectedIds([]);
    };
    const changePeriod = (value) => {
        setPeriod(value);
        setPage(1);
        setSelectedIds([]);
    };
    const clearFilters = () => {
        setStatus("All");
        setPeriod("all");
        setPage(1);
        setSelectedIds([]);
        setSearchParams({}, { replace: true });
    };
    const applyBulkStatus = () => {
        updateManyOrderStatuses(selectedIds, bulkStatus);
        setSelectedIds([]);
    };

    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow="Marketplace operations"
                title="Orders"
                description="Track fulfillment, review payments, and update order status across your sellers."
                actions={
                    <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis px-3 py-2">
                        {orders.length} sample orders
                    </span>
                }
            />
            <div className="alert alert-primary d-flex align-items-start gap-2 mb-4" role="note">
                <i className="bi bi-info-circle mt-1" aria-hidden="true" />
                <span>
                    Demo order records only. Status changes are saved in this browser and do not
                    affect a live marketplace.
                </span>
            </div>
            <OrderFilters
                search={search}
                onSearch={changeSearch}
                status={status}
                onStatusChange={changeStatus}
                period={period}
                onPeriodChange={changePeriod}
                onClear={clearFilters}
            />
            <section className="dashboard-card overflow-hidden" aria-label="Marketplace orders">
                {selectedIds.length > 0 && (
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 px-xl-4 py-3 bg-primary-subtle border-bottom">
                        <span className="small fw-semibold text-primary-emphasis">
                            {selectedIds.length} orders selected
                        </span>
                        <div className="d-flex align-items-center gap-2">
                            <label className="visually-hidden" htmlFor="bulk-order-status">
                                Set selected order status
                            </label>
                            <select
                                id="bulk-order-status"
                                className="form-select form-select-sm"
                                value={bulkStatus}
                                onChange={(event) => setBulkStatus(event.target.value)}
                            >
                                {orderStatuses.map((value) => (
                                    <option key={value}>{value}</option>
                                ))}
                            </select>
                            <button
                                className="btn btn-sm btn-primary text-nowrap"
                                type="button"
                                onClick={applyBulkStatus}
                            >
                                Apply status
                            </button>
                        </div>
                    </div>
                )}
                {visibleOrders.length ? (
                    <OrdersTable
                        orders={visibleOrders}
                        selectedIds={selectedIds}
                        onSelectionChange={setSelectedIds}
                        onStatusChange={updateOrderStatus}
                    />
                ) : (
                    <div className="text-center py-5 px-3">
                        <span className="metric-icon bg-primary-subtle text-primary-emphasis mb-3">
                            <i className="bi bi-search" aria-hidden="true" />
                        </span>
                        <h2 className="h5 fw-bold">No orders found</h2>
                        <p className="text-body-secondary mb-3">
                            Try another search or clear the selected filters.
                        </p>
                        <button
                            className="btn btn-outline-primary"
                            type="button"
                            onClick={clearFilters}
                        >
                            Clear filters
                        </button>
                    </div>
                )}
                <Pagination
                    currentPage={Math.min(page, pageCount)}
                    pageSize={pageSize}
                    totalItems={filteredOrders.length}
                    onPageChange={(nextPage) => setPage(Math.min(Math.max(nextPage, 1), pageCount))}
                    onPageSizeChange={(nextSize) => {
                        setPageSize(nextSize);
                        setPage(1);
                    }}
                />
            </section>
        </div>
    );
}

import { useMemo, useState } from "react";
import PageHeader from "../../components/pageHeader/index.jsx";
import VendorsTable from "../../components/vendorsTable/index.jsx";
import { initialVendors } from "../../data/vendorsData.js";
import { useLocalStorage } from "../../hooks/useLocalStorage.js";

export default function Vendors() {
    const [storedVendors, setVendors] = useLocalStorage("marketlane-vendors", initialVendors);
    const vendors = Array.isArray(storedVendors) ? storedVendors : initialVendors;
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const filteredVendors = useMemo(
        () =>
            vendors.filter((vendor) => {
                const query = search.trim().toLowerCase();
                return (
                    (!query ||
                        [vendor.name, vendor.category, vendor.email, vendor.location].some(
                            (value) => value.toLowerCase().includes(query),
                        )) &&
                    (status === "All" || vendor.status === status)
                );
            }),
        [vendors, search, status],
    );
    const updateStatus = (id, nextStatus) =>
        setVendors((current) =>
            (Array.isArray(current) ? current : initialVendors).map((vendor) =>
                vendor.id === id ? { ...vendor, status: nextStatus } : vendor,
            ),
        );
    const pendingCount = vendors.filter((vendor) => vendor.status === "Pending review").length;
    const activeCount = vendors.filter((vendor) => vendor.status === "Approved").length;

    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow="Seller network"
                title="Vendors"
                description="Review partner performance and keep seller approvals up to date."
                actions={
                    <button
                        className="btn btn-primary"
                        type="button"
                        onClick={() => setStatus("Pending review")}
                    >
                        <i className="bi bi-person-plus me-2" aria-hidden="true" />
                        Review applications
                    </button>
                }
            />
            <div className="alert alert-primary d-flex gap-2 mb-4" role="note">
                <i className="bi bi-info-circle mt-1" aria-hidden="true" />
                <span>
                    Sample vendor profiles only. Approval updates are saved locally and do not
                    contact sellers.
                </span>
            </div>
            <div className="row g-3 mb-4">
                {[
                    {
                        label: "Total vendors",
                        value: vendors.length,
                        icon: "bi-shop",
                        tone: "primary",
                    },
                    {
                        label: "Approved partners",
                        value: activeCount,
                        icon: "bi-patch-check",
                        tone: "success",
                    },
                    {
                        label: "Awaiting review",
                        value: pendingCount,
                        icon: "bi-hourglass-split",
                        tone: "warning",
                    },
                ].map((metric) => (
                    <div className="col-sm-4" key={metric.label}>
                        <div className="dashboard-card p-3 h-100 d-flex align-items-center justify-content-between gap-3">
                            <div>
                                <div className="small text-body-secondary">{metric.label}</div>
                                <div className="fs-4 fw-bold mt-1">{metric.value}</div>
                            </div>
                            <span
                                className={`metric-icon bg-${metric.tone}-subtle text-${metric.tone}-emphasis`}
                            >
                                <i className={`bi ${metric.icon} fs-5`} aria-hidden="true" />
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            <section
                className="dashboard-card overflow-hidden"
                aria-label="Marketplace vendor directory"
            >
                <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 p-3 p-xl-4 border-bottom">
                    <div>
                        <h2 className="h5 fw-bold mb-1">Seller directory</h2>
                        <p className="small text-body-secondary mb-0">
                            Vendor status and sample performance
                        </p>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                        <label className="visually-hidden" htmlFor="vendor-search">
                            Search vendors
                        </label>
                        <input
                            id="vendor-search"
                            className="form-control"
                            type="search"
                            placeholder="Search vendors..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        <label className="visually-hidden" htmlFor="vendor-filter-status">
                            Filter vendors by status
                        </label>
                        <select
                            id="vendor-filter-status"
                            className="form-select"
                            value={status}
                            onChange={(event) => setStatus(event.target.value)}
                        >
                            <option value="All">All statuses</option>
                            <option>Approved</option>
                            <option>Pending review</option>
                            <option>Paused</option>
                        </select>
                    </div>
                </div>
                {filteredVendors.length ? (
                    <VendorsTable vendors={filteredVendors} onStatusChange={updateStatus} />
                ) : (
                    <div className="text-center py-5">
                        <h3 className="h5">No vendors found</h3>
                        <p className="text-body-secondary mb-0">Try another search or status.</p>
                    </div>
                )}
            </section>
        </div>
    );
}

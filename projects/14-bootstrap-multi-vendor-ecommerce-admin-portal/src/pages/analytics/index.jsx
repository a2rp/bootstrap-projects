import { useMemo, useState } from "react";
import PageHeader from "../../components/pageHeader/index.jsx";
import RevenueChart from "../../components/revenueChart/index.jsx";
import SalesChannelChart from "../../components/salesChannelChart/index.jsx";
import { revenueSeries, salesChannels } from "../../data/dashboardData.js";
import { initialVendors } from "../../data/vendorsData.js";

export default function Analytics() {
    const [range, setRange] = useState("12");
    const chartSeries = useMemo(
        () => ({
            labels: revenueSeries.labels.slice(-Number(range)),
            sales: revenueSeries.sales.slice(-Number(range)),
            orders: revenueSeries.orders.slice(-Number(range)),
        }),
        [range],
    );
    const rangeLabel = range === "12" ? "Last 12 months" : `Last ${range} months`;
    const topVendors = [...initialVendors]
        .filter((vendor) => vendor.revenue > 0)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);
    const maxRevenue = topVendors[0]?.revenue || 1;
    const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow="Business intelligence"
                title="Analytics"
                description="Explore illustrative sales trends and seller contribution across the marketplace."
                actions={
                    <label className="small fw-semibold d-flex align-items-center gap-2">
                        Reporting period
                        <select
                            className="form-select"
                            aria-label="Analytics reporting period"
                            value={range}
                            onChange={(event) => setRange(event.target.value)}
                        >
                            <option value="12">Last 12 months</option>
                            <option value="6">Last 6 months</option>
                            <option value="3">Last 3 months</option>
                        </select>
                    </label>
                }
            />
            <div className="alert alert-primary d-flex gap-2 mb-4" role="note">
                <i className="bi bi-info-circle mt-1" aria-hidden="true" />
                <span>
                    Sample analytics only. Reporting period: <strong>{rangeLabel}</strong>. Values
                    do not represent a live business.
                </span>
            </div>
            <div className="row g-3 g-xl-4 mb-4">
                <div className="col-xl-8">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="analytics-revenue-title"
                    >
                        <div className="mb-3">
                            <h2 id="analytics-revenue-title" className="h5 fw-bold mb-1">
                                Revenue and order volume
                            </h2>
                            <p className="small text-body-secondary mb-0">
                                {rangeLabel} · revenue in thousands, order count in hundreds
                            </p>
                        </div>
                        <RevenueChart series={chartSeries} compact />
                    </section>
                </div>
                <div className="col-xl-4">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="analytics-channel-title"
                    >
                        <h2 id="analytics-channel-title" className="h5 fw-bold mb-1">
                            Sales channels
                        </h2>
                        <p className="small text-body-secondary mb-3">
                            Channel contribution · {rangeLabel.toLowerCase()}
                        </p>
                        <SalesChannelChart channels={salesChannels} />
                    </section>
                </div>
            </div>
            <div className="row g-3 g-xl-4">
                <div className="col-lg-7">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="vendor-performance-title"
                    >
                        <h2 id="vendor-performance-title" className="h5 fw-bold mb-1">
                            Top vendors by gross sales
                        </h2>
                        <p className="small text-body-secondary mb-4">
                            Illustrative seller contribution · {rangeLabel.toLowerCase()}
                        </p>
                        <div className="d-grid gap-4">
                            {topVendors.map((vendor) => (
                                <div key={vendor.id}>
                                    <div className="d-flex justify-content-between gap-3 mb-2">
                                        <span className="fw-semibold small">{vendor.name}</span>
                                        <span className="small text-body-secondary">
                                            {currency.format(vendor.revenue)}
                                        </span>
                                    </div>
                                    <div
                                        className="progress"
                                        role="progressbar"
                                        aria-label={`${vendor.name} sales share`}
                                        aria-valuenow={Math.round(
                                            (vendor.revenue / maxRevenue) * 100,
                                        )}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                        style={{ height: 9 }}
                                    >
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${(vendor.revenue / maxRevenue) * 100}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
                <div className="col-lg-5">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="report-notes-title"
                    >
                        <h2 id="report-notes-title" className="h5 fw-bold mb-3">
                            Report notes
                        </h2>
                        <div className="d-grid gap-3">
                            <div className="p-3 rounded-4 bg-light">
                                <div className="fw-semibold small">Gross sales include</div>
                                <p className="small text-body-secondary mb-0 mt-1">
                                    Completed and in-progress sample orders, before marketplace
                                    fees.
                                </p>
                            </div>
                            <div className="p-3 rounded-4 bg-light">
                                <div className="fw-semibold small">Seller contribution</div>
                                <p className="small text-body-secondary mb-0 mt-1">
                                    Vendor figures are illustrative and provided to demonstrate
                                    comparison patterns.
                                </p>
                            </div>
                            <div className="p-3 rounded-4 bg-light">
                                <div className="fw-semibold small">No live connection</div>
                                <p className="small text-body-secondary mb-0 mt-1">
                                    This dashboard does not fetch or report real transaction data.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

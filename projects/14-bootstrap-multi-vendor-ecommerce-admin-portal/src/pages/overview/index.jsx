import { useMemo, useState } from "react";
import AlertsPanel from "../../components/alertsPanel/index.jsx";
import KpiGrid from "../../components/kpiGrid/index.jsx";
import PageHeader from "../../components/pageHeader/index.jsx";
import RecentOrders from "../../components/recentOrders/index.jsx";
import RevenueChart from "../../components/revenueChart/index.jsx";
import SalesChannelChart from "../../components/salesChannelChart/index.jsx";
import {
    dashboardAlerts,
    dashboardMetrics,
    recentActivity,
    revenueSeries,
    salesChannels,
} from "../../data/dashboardData.js";

export default function Overview({ orders }) {
    const [range, setRange] = useState("12");
    const chartSeries = useMemo(
        () => ({
            labels: revenueSeries.labels.slice(-Number(range)),
            sales: revenueSeries.sales.slice(-Number(range)),
            orders: revenueSeries.orders.slice(-Number(range)),
        }),
        [range],
    );

    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow="Marketplace overview"
                title="Good morning, Ashish."
                description="Here is what is happening across your seller network today."
                actions={
                    <span className="badge rounded-pill bg-primary-subtle text-primary-emphasis px-3 py-2">
                        <i className="bi bi-info-circle me-1" aria-hidden="true" />
                        Sample workspace
                    </span>
                }
            />
            <div className="alert alert-primary d-flex align-items-start gap-2 mb-4" role="note">
                <i className="bi bi-info-circle mt-1" aria-hidden="true" />
                <span>
                    Illustrative marketplace data for demonstration. These figures are not connected
                    to a live store.
                </span>
            </div>
            <KpiGrid metrics={dashboardMetrics} />
            <div className="row g-3 g-xl-4 mb-4">
                <div className="col-xl-8">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="revenue-title"
                    >
                        <div className="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-3">
                            <div>
                                <h2 id="revenue-title" className="h5 fw-bold mb-1">
                                    Revenue overview
                                </h2>
                                <p className="small text-body-secondary mb-0">
                                    Sales and order volume through the marketplace
                                </p>
                            </div>
                            <label className="small text-body-secondary d-flex align-items-center gap-2">
                                Period
                                <select
                                    className="form-select form-select-sm"
                                    aria-label="Revenue chart time range"
                                    value={range}
                                    onChange={(event) => setRange(event.target.value)}
                                >
                                    <option value="12">Last 12 months</option>
                                    <option value="6">Last 6 months</option>
                                    <option value="3">Last 3 months</option>
                                </select>
                            </label>
                        </div>
                        <RevenueChart series={chartSeries} compact />
                    </section>
                </div>
                <div className="col-xl-4">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="channels-title"
                    >
                        <h2 id="channels-title" className="h5 fw-bold mb-1">
                            Sales channels
                        </h2>
                        <p className="small text-body-secondary mb-3">
                            Share of sample gross sales
                        </p>
                        <SalesChannelChart channels={salesChannels} />
                    </section>
                </div>
            </div>
            <div className="row g-3 g-xl-4 mb-4">
                <div className="col-xl-7">
                    <AlertsPanel alerts={dashboardAlerts} />
                </div>
                <div className="col-xl-5">
                    <section
                        className="dashboard-card p-3 p-xl-4 h-100"
                        aria-labelledby="activity-title"
                    >
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <h2 id="activity-title" className="h5 fw-bold mb-0">
                                Recent activity
                            </h2>
                            <i className="bi bi-three-dots" aria-hidden="true" />
                        </div>
                        <div className="d-grid">
                            {recentActivity.map((item) => (
                                <div
                                    className="d-flex align-items-start gap-3 py-3 border-bottom"
                                    key={item.id}
                                >
                                    <span
                                        className={`metric-icon bg-${item.tone}-subtle text-${item.tone}-emphasis`}
                                    >
                                        <i className={`bi ${item.icon}`} aria-hidden="true" />
                                    </span>
                                    <div className="flex-grow-1 min-w-0">
                                        <div className="d-flex justify-content-between gap-2">
                                            <strong className="small">{item.title}</strong>
                                            <span className="small text-body-secondary">
                                                {item.time}
                                            </span>
                                        </div>
                                        <div className="small text-body-secondary mt-1">
                                            {item.detail}
                                        </div>
                                    </div>
                                    <span className="small fw-semibold">{item.amount}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
            <RecentOrders orders={orders} />
        </div>
    );
}

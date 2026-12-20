import { useState } from "react";
import { dateRanges, kpiData } from "./data/dashboardData.js";
import AlertsPanel from "./components/alertsPanel/index.jsx";
import AnalyticsPanel from "./components/analyticsPanel/index.jsx";
import Footer from "./components/footer/index.jsx";
import KpiGrid from "./components/kpiGrid/index.jsx";
import PageHeader from "./components/pageHeader/index.jsx";
import Sidebar from "./components/sidebar/index.jsx";
import Topbar from "./components/topbar/index.jsx";
import Transactions from "./components/transactions/index.jsx";

export default function App() {
    const [range, setRange] = useState(dateRanges[1]);
    const [search, setSearch] = useState("");

    return (
        <div className="container-fluid min-vh-100 bg-body-tertiary p-0">
            <div className="row g-0 min-vh-100">
                <Sidebar />
                <div className="col min-vh-100 d-flex flex-column">
                    <Topbar searchValue={search} onSearchChange={setSearch} />
                    <main className="container-fluid px-3 px-xl-4 py-4 flex-grow-1">
                        <div className="alert alert-primary d-flex align-items-center gap-2 py-2 small mb-4" role="note">
                            <i className="bi bi-info-circle-fill" aria-hidden="true" />
                            <span>Sample dashboard data for demonstration. Metrics do not represent a live business.</span>
                        </div>
                        <PageHeader range={range} onRangeChange={setRange} />
                        <KpiGrid metrics={kpiData} />
                        <AnalyticsPanel />
                        <AlertsPanel />
                        <Transactions search={search} onSearchChange={setSearch} />
                    </main>
                    <div className="container-fluid px-3 px-xl-4"><Footer /></div>
                </div>
            </div>
        </div>
    );
}

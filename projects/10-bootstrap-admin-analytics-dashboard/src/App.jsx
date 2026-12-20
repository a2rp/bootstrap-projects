import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Footer from "./components/footer/index.jsx";
import Sidebar from "./components/sidebar/index.jsx";
import Topbar from "./components/topbar/index.jsx";
import { dateRanges } from "./data/dashboardData.js";
import AnalyticsPage from "./pages/AnalyticsPage.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import TransactionsPage from "./pages/TransactionsPage.jsx";

function NotFoundPage() {
    return (
        <section className="text-center py-5" aria-labelledby="not-found-title">
            <div className="display-4 text-primary mb-3"><i className="bi bi-compass" aria-hidden="true" /></div>
            <h1 id="not-found-title" className="h3 fw-bold">Page not found</h1>
            <p className="text-secondary">The dashboard page you requested is not available.</p>
            <Link className="btn btn-primary" to="/">Return to overview</Link>
        </section>
    );
}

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
                        <Routes>
                            <Route path="/" element={<OverviewPage range={range} onRangeChange={setRange} />} />
                            <Route path="/analytics" element={<AnalyticsPage />} />
                            <Route path="/transactions" element={<TransactionsPage search={search} onSearchChange={setSearch} />} />
                            <Route path="/reports" element={<ReportsPage />} />
                            <Route path="/settings" element={<SettingsPage />} />
                            <Route path="/help" element={<HelpPage />} />
                            <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                    </main>
                    <div className="container-fluid px-3 px-xl-4"><Footer /></div>
                </div>
            </div>
        </div>
    );
}

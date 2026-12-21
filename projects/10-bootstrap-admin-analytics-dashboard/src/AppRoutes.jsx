import { lazy, Suspense } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";

const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage.jsx"));
const HelpPage = lazy(() => import("./pages/HelpPage.jsx"));
const OverviewPage = lazy(() => import("./pages/OverviewPage.jsx"));
const ReportsPage = lazy(() => import("./pages/ReportsPage.jsx"));
const SettingsPage = lazy(() => import("./pages/SettingsPage.jsx"));
const TransactionsPage = lazy(() => import("./pages/TransactionsPage.jsx"));

function NotFoundPage() {
    return (
        <section className="text-center py-5" aria-labelledby="not-found-title">
            <div className="display-4 text-primary mb-3">
                <i className="bi bi-compass" aria-hidden="true" />
            </div>
            <h1 id="not-found-title" className="h3 fw-bold">
                Page not found
            </h1>
            <p className="text-secondary">The dashboard page you requested is not available.</p>
            <Link className="btn btn-primary" to="/">
                Return to overview
            </Link>
        </section>
    );
}

export default function AppRoutes({ range, onRangeChange, search, onSearchChange }) {
    const location = useLocation();

    return (
        <Suspense
            key={location.pathname}
            fallback={
                <div
                    className="min-vh-100 d-flex align-items-center justify-content-center"
                    role="status"
                    aria-label="Loading page"
                >
                    <span className="spinner-border text-primary" aria-hidden="true" />
                </div>
            }
        >
            <Routes location={location}>
                <Route
                    path="/"
                    element={<OverviewPage range={range} onRangeChange={onRangeChange} />}
                />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route
                    path="/transactions"
                    element={<TransactionsPage search={search} onSearchChange={onSearchChange} />}
                />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/help" element={<HelpPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
}

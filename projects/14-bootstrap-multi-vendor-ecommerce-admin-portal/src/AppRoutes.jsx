import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

const Overview = lazy(() => import("./pages/overview/index.jsx"));
const Orders = lazy(() => import("./pages/orders/index.jsx"));
const Inventory = lazy(() => import("./pages/inventory/index.jsx"));
const Vendors = lazy(() => import("./pages/vendors/index.jsx"));
const Analytics = lazy(() => import("./pages/analytics/index.jsx"));
const Settings = lazy(() => import("./pages/settings/index.jsx"));
const NotFound = lazy(() => import("./pages/notFound/index.jsx"));

export default function AppRoutes({
    orders,
    updateOrderStatus,
    updateManyOrderStatuses,
}) {
    const location = useLocation();

    return (
        <Suspense
            key={location.pathname}
            fallback={
                <div
                    className="d-flex min-vh-100 align-items-center justify-content-center"
                    role="status"
                    aria-label="Loading page"
                >
                    <span
                        className="spinner-border text-primary"
                        aria-hidden="true"
                    />
                </div>
            }
        >
            <Routes>
                <Route path="/" element={<Navigate to="/overview" replace />} />
                <Route
                    path="/overview"
                    element={<Overview orders={orders} />}
                />
                <Route
                    path="/orders"
                    element={
                        <Orders
                            orders={orders}
                            updateOrderStatus={updateOrderStatus}
                            updateManyOrderStatuses={updateManyOrderStatuses}
                        />
                    }
                />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/vendors" element={<Vendors />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}

import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

const Home = lazy(() => import("./pages/home/index.jsx"));
const Foundations = lazy(() => import("./pages/foundations/index.jsx"));
const Components = lazy(() => import("./pages/components/index.jsx"));
const Forms = lazy(() => import("./pages/forms/index.jsx"));
const Themes = lazy(() => import("./pages/themes/index.jsx"));
const NotFound = lazy(() => import("./pages/notFound/index.jsx"));

export default function AppRoutes({ theme, onThemeChange }) {
    const location = useLocation();
    return (
        <Suspense
            key={location.pathname}
            fallback={
                <div className="d-flex justify-content-center align-items-center py-5">
                    <div
                        className="spinner-border text-primary"
                        role="status"
                        aria-label="Loading page"
                    />
                </div>
            }
        >
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/foundations" element={<Foundations />} />
                <Route path="/components" element={<Components />} />
                <Route path="/forms" element={<Forms />} />
                <Route path="/themes" element={<Themes theme={theme} onChange={onThemeChange} />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}

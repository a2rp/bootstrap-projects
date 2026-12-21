import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

const Home = lazy(() => import("./pages/home/index.jsx"));
const ArticlePage = lazy(() => import("./pages/article/index.jsx"));
const NotFound = lazy(() => import("./pages/notFound/index.jsx"));

const RouteSpinner = () => (
    <div
        className="min-vh-100 d-flex align-items-center justify-content-center"
        role="status"
        aria-label="Loading page"
    >
        <span className="spinner-border text-secondary" aria-hidden="true" />
    </div>
);

const AppRoutes = () => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<RouteSpinner />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/articles/:slug" element={<ArticlePage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;

import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Spinner from "./components/spinner/index.jsx";
import BootstrapTopicPage from "./components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "./data/bootstrapSections";

const Home = lazy(() => import("./pages/home/index.jsx"));
const NotFound = lazy(() => import("./pages/notFound/index.jsx"));

const AppRoutes = () => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<Spinner />}>
            <Routes>
                <Route path="/" element={<Home />} />
                {bootstrapSections.flatMap((section) => [
                    <Route
                        element={<BootstrapTopicPage section={section} />}
                        key={section.to}
                        path={section.to}
                    />,
                    ...section.items.map((topic) => (
                        <Route
                            element={<BootstrapTopicPage section={section} topic={topic} />}
                            key={topic.to}
                            path={topic.to}
                        />
                    )),
                ])}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;

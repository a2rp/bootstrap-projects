import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Spinner from "./components/spinner/index.jsx";
import { bootstrapSections } from "./data/bootstrapSections";

const Home = lazy(() => import("./pages/home/index.jsx"));
const NotFound = lazy(() => import("./pages/notFound/index.jsx"));
const pageModules = import.meta.glob("./pages/**/index.jsx");

const topicRoutes = bootstrapSections.flatMap((section) => {
    const SectionPage = lazy(pageModules[`./pages/${section.slug}/index.jsx`]);

    return [
        <Route element={<SectionPage />} key={section.to} path={section.to} />,
        ...section.items.map((topic) => {
            const TopicPage = lazy(pageModules[`./pages/${section.slug}/${topic.slug}/index.jsx`]);

            return <Route element={<TopicPage />} key={topic.to} path={topic.to} />;
        }),
    ];
});

const AppRoutes = () => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<Spinner />}>
            <Routes>
                <Route path="/" element={<Home />} />
                {topicRoutes}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;

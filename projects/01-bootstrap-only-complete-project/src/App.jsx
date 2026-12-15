import { useEffect } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import CoverageHero from "./components/CoverageHero.jsx";
import GoToTopButton from "./components/GoToTopButton.jsx";
import ShowcaseFooter from "./components/ShowcaseFooter.jsx";
import ShowcaseNavbar from "./components/ShowcaseNavbar.jsx";
import TopicDirectory from "./components/TopicDirectory.jsx";
import TopicPage from "./components/TopicPage.jsx";

const ScrollToRouteTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [pathname]);

    return null;
};

const HomePage = () => (
    <main>
        <CoverageHero />
        <TopicDirectory />
    </main>
);

const NotFoundPage = () => (
    <main className="container py-5">
        <div className="alert alert-warning" role="alert">
            <h1 className="h4">Topic not found</h1>
            <p className="mb-2">Choose a component or utility from the full Bootstrap topic directory.</p>
            <NavLink className="alert-link" to="/">Browse all topics</NavLink>
        </div>
    </main>
);

const App = () => {
    return (
        <>
            <ScrollToRouteTop />
            <ShowcaseNavbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/components" element={<main><TopicDirectory groupSlug="components" /></main>} />
                <Route path="/utilities" element={<main><TopicDirectory groupSlug="utilities" /></main>} />
                <Route path="/:group/:topic" element={<TopicPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <ShowcaseFooter />
            <GoToTopButton />
        </>
    );
};

export default App;

import { useEffect, useRef } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import CoverageHero from "./components/CoverageHero.jsx";
import GoToTopButton from "./components/GoToTopButton.jsx";
import ShowcaseFooter from "./components/ShowcaseFooter.jsx";
import ShowcaseNavbar from "./components/ShowcaseNavbar.jsx";
import TopicDirectory from "./components/TopicDirectory.jsx";
import TopicExplorer from "./components/TopicExplorer.jsx";

const ScrollToRouteTop = () => {
    const { pathname } = useLocation();
    const lastSection = useRef("");

    useEffect(() => {
        const section = pathname.split("/").filter(Boolean)[0] ?? "home";
        if (section !== lastSection.current) window.scrollTo({ top: 0, behavior: "auto" });
        lastSection.current = section;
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
                <Route path="/components" element={<TopicExplorer groupSlug="components" />} />
                <Route path="/components/:topic" element={<TopicExplorer groupSlug="components" />} />
                <Route path="/utilities" element={<TopicExplorer groupSlug="utilities" />} />
                <Route path="/utilities/:topic" element={<TopicExplorer groupSlug="utilities" />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <ShowcaseFooter />
            <GoToTopButton />
        </>
    );
};

export default App;

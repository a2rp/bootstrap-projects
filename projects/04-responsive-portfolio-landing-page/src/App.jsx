import React, { useLayoutEffect } from "react";
import "./App.styled.css";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";
import About from "./pages/about";
import Contact from "./pages/contact";
import Home from "./pages/home";
import Work from "./pages/work";

const App = () => {
    useLayoutEffect(() => {
        const sectionId = decodeURIComponent(window.location.hash.slice(1));
        const section = document.getElementById(sectionId);
        if (!section) return;

        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, section.offsetTop - 76);
        root.style.scrollBehavior = previousScrollBehavior;
    }, []);

    return (
        <div className="appShell">
            <Header />
            <main className="appMain" id="main-content">
                <Home />
                <Work />
                <About />
                <Contact />
            </main>
            <Footer />
            <GoToTop />
        </div>
    );
};

export default App;

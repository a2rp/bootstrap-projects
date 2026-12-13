import React from "react";
import "./App.styled.css";
import About from "./pages/about";
import FAQ from "./pages/faq";
import Home from "./pages/home";
import Testimonials from "./pages/testimonials";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";

const App = () => {
    return (
        <div className="appShell">
            <a className="skipLink" href="#main-content">Skip to content</a>
            <Header />
            <main className="appMain" id="main-content" tabIndex="-1">
                <Home />
                <Testimonials />
                <FAQ />
                <About />
            </main>
            <Footer />
            <GoToTop />
        </div>
    );
};

export default App;

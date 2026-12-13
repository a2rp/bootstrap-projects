import React from "react";
import "./App.styled.css";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";
import About from "./pages/about";
import Contact from "./pages/contact";
import Home from "./pages/home";
import Process from "./pages/process";
import Work from "./pages/work";

const App = () => (
    <div className="appShell">
        <Header />
        <a className="skipLink" href="#main-content">Skip to content</a>
        <main className="appMain" id="main-content">
            <Home />
            <Work />
            <Process />
            <About />
            <Contact />
        </main>
        <Footer />
        <GoToTop />
    </div>
);

export default App;

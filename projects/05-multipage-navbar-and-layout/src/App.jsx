import React from "react";
import "./App.styled.css";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";
import About from "./pages/about";
import Home from "./pages/home";

const App = () => (
    <div className="appShell">
        <Header />
        <a className="skipLink" href="#main-content">Skip to content</a>
        <main className="appMain" id="main-content">
            <Home />
            <About />
        </main>
        <Footer />
        <GoToTop />
    </div>
);

export default App;

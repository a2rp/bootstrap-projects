import React from "react";
import "./App.styled.css";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";
import About from "./pages/about";
import Contact from "./pages/contact";
import Home from "./pages/home";
import Work from "./pages/work";

const App = () => (
    <div className="appShell">
        <Header />
        <main className="appMain">
            <Home />
            <Work />
            <About />
            <Contact />
        </main>
        <Footer />
        <GoToTop />
    </div>
);

export default App;

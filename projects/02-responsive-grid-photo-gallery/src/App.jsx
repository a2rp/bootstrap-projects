import React from "react";
import "./App.styled.css";
import About from "./pages/about";
import Gallery from "./pages/gallery";
import Home from "./pages/home";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";

const App = () => {
    return (
        <div className="app-shell">
            <Header />
            <main className="app-main">
                <Home />
                <Gallery />
                <About />
            </main>
            <Footer />
            <GoToTop />
        </div>
    );
};

export default App;

import React from "react";
import "./App.styled.css";
import About from "./pages/about";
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
                <About />
            </main>
            <Footer />
            <GoToTop />
        </div>
    );
};

export default App;

import React from "react";
import About from "./pages/about/index.jsx";
import Home from "./pages/home/index.jsx";
import Footer from "./components/footer/index.jsx";
import GoToTop from "./components/goToTop/index.jsx";
import Header from "./components/header/index.jsx";
import "./App.styled.css";

const App = () => (
  <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header />
    <main className="app-main" id="main-content" tabIndex="-1">
      <Home />
      <About />
    </main>
    <Footer />
    <GoToTop />
  </div>
);

export default App;

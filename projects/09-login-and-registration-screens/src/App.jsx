import React from "react";
import About from "./pages/about/index.jsx";
import Home from "./pages/home/index.jsx";
import Footer from "./components/footer/index.jsx";
import GoToTop from "./components/goToTop/index.jsx";
import Header from "./components/header/index.jsx";
import "./App.styled.css";

const App = () => (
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

export default App;

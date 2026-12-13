import React from "react";
import Header from "./components/header/index.jsx";
import Footer from "./components/footer/index.jsx";
import GoToTop from "./components/go-to-top/index.jsx";
import Home from "./pages/home/index.jsx";
import About from "./pages/about/index.jsx";
import "./App.styled.css";

const App = () => (
  <div className="appShell">
    <Header />
    <div className="pageSections">
      <Home />
      <About />
    </div>
    <Footer />
    <GoToTop />
  </div>
);

export default App;
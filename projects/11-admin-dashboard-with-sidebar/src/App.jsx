import React, { useState } from "react";
import Header from "./components/header/index.jsx";
import Footer from "./components/footer/index.jsx";
import GoToTop from "./components/go-to-top/index.jsx";
import Home from "./pages/home/index.jsx";
import About from "./pages/about/index.jsx";
import Sidebar from "./components/sidebar/index.jsx";
import Activity from "./pages/activity/index.jsx";
import "./App.styled.css";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="appShell">
      <Header onMenuClick={() => setSidebarOpen(true)} menuOpen={sidebarOpen} />
      <div className="appLayout">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="appMain"><Home /><Activity /><About /></main>
      </div>
      <Footer />
      <GoToTop />
    </div>
  );
};

export default App;

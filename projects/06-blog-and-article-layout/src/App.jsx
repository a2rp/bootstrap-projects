import React from "react";
import { useState } from "react";
import "./App.styled.css";
import About from "./pages/about";
import Articles from "./pages/articles";
import Contact from "./pages/contact";
import Home from "./pages/home";
import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";
import StoryReader from "./components/story-reader";

const App = () => {
    const [selectedStory, setSelectedStory] = useState(null);

    return (
        <div className="appShell">
            <a className="skipLink" href="#main-content">Skip to content</a>
            <Header />
            <main className="appMain" id="main-content" tabIndex="-1">
                <Home onRead={setSelectedStory} />
                <Articles onRead={setSelectedStory} />
                <About />
                <Contact />
            </main>
            <Footer />
            <GoToTop />
            <StoryReader story={selectedStory} onClose={() => setSelectedStory(null)} />
        </div>
    );
};

export default App;

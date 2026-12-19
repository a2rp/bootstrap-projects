import About from "./components/about/index.jsx";
import Contact from "./components/contact/index.jsx";
import Experience from "./components/experience/index.jsx";
import Footer from "./components/footer/index.jsx";
import Hero from "./components/hero/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import Projects from "./components/projects/index.jsx";
import Skills from "./components/skills/index.jsx";
import useScrollSpy from "./hooks/useScrollSpy.js";

const App = () => {
    useScrollSpy();

    return (
        <div className="min-vh-100 bg-body text-body">
            <a
                className="visually-hidden-focusable position-absolute top-0 start-0 p-3"
                href="#main-content"
            >
                Skip to content
            </a>
            <Navigation />
            <main id="main-content">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default App;

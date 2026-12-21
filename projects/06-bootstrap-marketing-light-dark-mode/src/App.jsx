import AnnouncementBar from "./components/announcementBar/index.jsx";
import Faq from "./components/faq/index.jsx";
import Features from "./components/features/index.jsx";
import FinalCta from "./components/finalCta/index.jsx";
import Footer from "./components/footer/index.jsx";
import Hero from "./components/hero/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import Results from "./components/results/index.jsx";
import Testimonials from "./components/testimonials/index.jsx";
import TrustBar from "./components/trustBar/index.jsx";
import useTheme from "./hooks/useTheme.js";

function App() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="min-vh-100 bg-body text-body">
            <a
                className="visually-hidden-focusable position-absolute top-0 start-0 p-3 bg-body"
                href="#main-content"
            >
                Skip to content
            </a>
            <AnnouncementBar />
            <Navigation theme={theme} onThemeToggle={toggleTheme} />
            <main id="main-content">
                <Hero />
                <TrustBar />
                <Features />
                <Results />
                <Testimonials />
                <Faq />
                <FinalCta />
            </main>
            <Footer />
        </div>
    );
}

export default App;

import AnnouncementBar from "./components/announcementBar/index.jsx";
import Benefits from "./components/benefits/index.jsx";
import Faq from "./components/faq/index.jsx";
import FeatureComparison from "./components/featureComparison/index.jsx";
import FinalCta from "./components/finalCta/index.jsx";
import Footer from "./components/footer/index.jsx";
import Hero from "./components/hero/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import Pricing from "./components/pricing/index.jsx";

const App = () => {
    return (
        <div className="min-vh-100 bg-body text-body">
            <a
                className="visually-hidden-focusable position-absolute top-0 start-0 p-3"
                href="#main-content"
            >
                Skip to content
            </a>
            <AnnouncementBar />
            <Navigation />
            <main id="main-content">
                <Hero />
                <Pricing />
                <Benefits />
                <FeatureComparison />
                <Faq />
                <FinalCta />
            </main>
            <Footer />
        </div>
    );
};

export default App;

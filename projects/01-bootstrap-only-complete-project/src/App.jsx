import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import CategoryShowcase from "./components/CategoryShowcase.jsx";

const App = () => {
    return (
        <>
            <SiteHeader />
            <main>
                <HeroSection />
                <CategoryShowcase />
            </main>
        </>
    );
};

export default App;

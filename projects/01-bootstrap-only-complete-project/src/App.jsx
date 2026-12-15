import { useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import CategoryShowcase from "./components/CategoryShowcase.jsx";
import ProductCatalog from "./components/ProductCatalog.jsx";
import PromiseStrip from "./components/PromiseStrip.jsx";
import StorySection from "./components/StorySection.jsx";
import FaqSection from "./components/FaqSection.jsx";

const App = () => {
    const [bagItems, setBagItems] = useState([]);

    const addToBag = (product) => {
        setBagItems((items) => [...items, product]);
    };

    return (
        <>
            <SiteHeader bagCount={bagItems.length} />
            <main>
                <HeroSection />
                <CategoryShowcase />
                <ProductCatalog onAddToBag={addToBag} />
                <PromiseStrip />
                <StorySection />
                <FaqSection />
            </main>
        </>
    );
};

export default App;

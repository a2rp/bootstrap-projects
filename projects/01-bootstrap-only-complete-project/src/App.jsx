import { useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import CategoryShowcase from "./components/CategoryShowcase.jsx";
import ProductCatalog from "./components/ProductCatalog.jsx";
import PromiseStrip from "./components/PromiseStrip.jsx";
import StorySection from "./components/StorySection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import CartOffcanvas from "./components/CartOffcanvas.jsx";
import CheckoutModal from "./components/CheckoutModal.jsx";
import NewsletterSection from "./components/NewsletterSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

const App = () => {
    const [bagItems, setBagItems] = useState([]);

    const addToBag = (product) => {
        setBagItems((items) => {
            const existingItem = items.find((item) => item.id === product.id);
            if (existingItem) {
                return items.map((item) => item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item);
            }
            return [...items, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (productId, quantity) => {
        setBagItems((items) => quantity < 1
            ? items.filter((item) => item.id !== productId)
            : items.map((item) => item.id === productId ? { ...item, quantity } : item));
    };
    const completeDemoOrder = () => setBagItems([]);
    const bagCount = bagItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <>
            <SiteHeader bagCount={bagCount} />
            <main>
                <HeroSection />
                <CategoryShowcase />
                <ProductCatalog onAddToBag={addToBag} />
                <PromiseStrip />
                <StorySection />
                <FaqSection />
                <NewsletterSection />
            </main>
            <SiteFooter />
            <CartOffcanvas items={bagItems} onUpdateQuantity={updateQuantity} />
            <CheckoutModal onPlaceOrder={completeDemoOrder} />
        </>
    );
};

export default App;

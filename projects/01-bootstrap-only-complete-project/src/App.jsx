import { useMemo, useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import CategoryShowcase from "./components/CategoryShowcase.jsx";
import ProductCatalog from "./components/ProductCatalog.jsx";
import ProductCard from "./components/ProductCard.jsx";
import PromiseStrip from "./components/PromiseStrip.jsx";
import StorySection from "./components/StorySection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import CartOffcanvas from "./components/CartOffcanvas.jsx";
import CheckoutModal from "./components/CheckoutModal.jsx";
import NewsletterSection from "./components/NewsletterSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import products from "./data/products.js";

const App = () => {
    const [bagItems, setBagItems] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All items");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("featured");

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
    const visibleProducts = useMemo(() => {
        const matchingProducts = products.filter((product) => {
            const matchesCategory = activeCategory === "All items" || product.category === activeCategory;
            const matchesSearch = `${product.name} ${product.description} ${product.category}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase().trim());
            return matchesCategory && matchesSearch;
        });
        return sortOrder === "price-low"
            ? [...matchingProducts].sort((first, second) => first.price - second.price)
            : matchingProducts;
    }, [activeCategory, searchTerm, sortOrder]);

    return (
        <>
            <SiteHeader bagCount={bagCount} />
            <main>
                <HeroSection />
                <CategoryShowcase />
                <ProductCatalog
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    sortOrder={sortOrder}
                    onSortChange={setSortOrder}
                    resultCount={visibleProducts.length}
                />
                <section className="container pb-5" aria-label="Products">
                    {visibleProducts.length > 0 ? (
                        <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
                            {visibleProducts.map((product) => (
                                <div className="col" key={product.id}>
                                    <ProductCard product={product} onAddToBag={addToBag} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="alert alert-light border" role="status">
                            No products match that search. Try another term.
                        </div>
                    )}
                </section>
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

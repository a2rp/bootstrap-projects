import { useRef, useState } from "react";
import Offcanvas from "bootstrap/js/dist/offcanvas.js";
import AnnouncementBar from "./components/announcementBar/index.jsx";
import CartOffcanvas from "./components/cartOffcanvas/index.jsx";
import CartToast from "./components/cartToast/index.jsx";
import CheckoutForm from "./components/checkoutForm/index.jsx";
import Footer from "./components/footer/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import ProductDetails from "./components/productDetails/index.jsx";
import ProductGallery from "./components/productGallery/index.jsx";
import ProductHighlights from "./components/productHighlights/index.jsx";
import { productData } from "./data/productData.js";
import useCart from "./hooks/useCart.js";

function App() {
    const cart = useCart();
    const [selectedImageId, setSelectedImageId] = useState(productData.images[0].id);
    const [bundleId, setBundleId] = useState(productData.bundleOptions[0].id);
    const [quantity, setQuantity] = useState(1);
    const [notice, setNotice] = useState(null);
    const cartRef = useRef(null);

    function openCart() {
        const element = document.getElementById("northline-cart");

        if (element) {
            cartRef.current = Offcanvas.getOrCreateInstance(element);
            cartRef.current.show();
        }
    }

    function closeCart() {
        cartRef.current?.hide();
    }

    function addProductToCart() {
        const bundle = productData.bundleOptions.find((option) => option.id === bundleId);
        cart.addItem(productData, bundleId, quantity);
        setNotice({
            key: Date.now(),
            message: `${productData.name} · ${bundle.label} added to your bag.`,
        });
    }

    function completeDemoOrder() {
        cart.clearCart();
    }

    return (
        <div id="top" className="min-vh-100 d-flex flex-column">
            <AnnouncementBar />
            <Navigation itemCount={cart.itemCount} onOpenCart={openCart} />
            <main className="flex-grow-1">
                <section className="container py-5" id="product" aria-labelledby="product-title">
                    <nav aria-label="Breadcrumb" className="mb-4">
                        <ol className="breadcrumb small mb-0">
                            <li className="breadcrumb-item">
                                <a href="#top">Shop</a>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Headphones
                            </li>
                        </ol>
                    </nav>
                    <div className="row align-items-center g-4 g-lg-5">
                        <div className="col-lg-6">
                            <ProductGallery
                                images={productData.images}
                                selectedImageId={selectedImageId}
                                onSelect={setSelectedImageId}
                            />
                        </div>
                        <div className="col-lg-6 col-xl-5 offset-xl-1">
                            <ProductDetails
                                product={productData}
                                bundleId={bundleId}
                                onBundleChange={setBundleId}
                                quantity={quantity}
                                onQuantityChange={setQuantity}
                                onAdd={addProductToCart}
                            />
                        </div>
                    </div>
                </section>
                <ProductHighlights product={productData} />
                <CheckoutForm
                    items={cart.items}
                    subtotal={cart.subtotal}
                    onOrderComplete={completeDemoOrder}
                />
            </main>
            <Footer />
            <CartOffcanvas
                items={cart.items}
                subtotal={cart.subtotal}
                onQuantityChange={cart.updateQuantity}
                onRemove={cart.removeItem}
                onClose={closeCart}
            />
            <CartToast notice={notice?.message} key={notice?.key} onOpenCart={openCart} />
        </div>
    );
}

export default App;

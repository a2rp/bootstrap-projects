import { useMemo, useState } from "react";
import ProductCard from "./ProductCard.jsx";

const products = [
    {
        id: 1,
        name: "Daytrip Bottle",
        category: "Drinkware",
        description: "A dependable stainless-steel bottle for long days out.",
        price: 32,
        label: "Bestseller",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Reusable stainless-steel water bottle",
    },
    {
        id: 2,
        name: "Market Tote",
        category: "Carry",
        description: "A roomy, everyday carryall made for repeat use.",
        price: 28,
        label: "New",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Everyday leather tote bag",
    },
    {
        id: 3,
        name: "Studio Lamp",
        category: "Desk",
        description: "Warm, focused light for the hours spent making things.",
        price: 76,
        label: "Staff pick",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Minimal table lamp on a desk",
    },
    {
        id: 4,
        name: "Sunday Throw",
        category: "Home",
        description: "A soft cotton layer for slow mornings and cool evenings.",
        price: 64,
        label: "",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Warm, relaxed living room with a soft throw",
    },
    {
        id: 5,
        name: "Everyday Mug",
        category: "Home",
        description: "A sturdy ceramic mug with a comfortable, easy grip.",
        price: 22,
        label: "Bestseller",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Ceramic coffee mug on a table",
    },
    {
        id: 6,
        name: "Field Pouch",
        category: "Carry",
        description: "Keep the small essentials together, wherever you go.",
        price: 34,
        label: "",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Compact everyday bag in a neutral color",
    },
];

const categories = ["All items", "Drinkware", "Carry", "Desk", "Home"];

const ProductCatalog = ({ onAddToBag }) => {
    const [activeCategory, setActiveCategory] = useState("All items");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("featured");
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
        <section className="container py-5" id="shop" aria-labelledby="shop-title">
            <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
                <div>
                    <p className="text-uppercase text-secondary small fw-semibold mb-2">Good design, daily use</p>
                    <h2 className="display-6 fw-bold mb-0" id="shop-title">The everyday edit</h2>
                </div>
                <div className="input-group" style={{ maxWidth: "340px" }}>
                    <label className="visually-hidden" htmlFor="product-search">Search products</label>
                    <span className="input-group-text bg-white" aria-hidden="true">⌕</span>
                    <input
                        className="form-control"
                        id="product-search"
                        type="search"
                        placeholder="Search the collection"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                    />
                </div>
            </div>

            <ul className="nav nav-pills gap-2 mb-4" aria-label="Filter products by collection">
                {categories.map((category) => (
                    <li className="nav-item" key={category}>
                        <button
                            className={`nav-link ${activeCategory === category ? "active" : "text-dark bg-body-tertiary"}`}
                            type="button"
                            aria-pressed={activeCategory === category}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    </li>
                ))}
            </ul>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="small text-secondary mb-0" aria-live="polite">{visibleProducts.length} items</p>
                <label className="small text-secondary" htmlFor="product-sort">Sort by</label>
                <select
                    className="form-select form-select-sm w-auto ms-2"
                    id="product-sort"
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value)}
                >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: low to high</option>
                </select>
            </div>

            {visibleProducts.length > 0 ? (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
                    {visibleProducts.map((product) => (
                        <div className="col" key={product.id}>
                            <ProductCard product={product} onAddToBag={onAddToBag} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="alert alert-light border" role="status">No products match that search. Try another term.</div>
            )}
        </section>
    );
};

export default ProductCatalog;

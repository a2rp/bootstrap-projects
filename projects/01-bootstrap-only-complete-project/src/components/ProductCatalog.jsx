const categories = ["All items", "Drinkware", "Carry", "Desk", "Home"];

const ProductCatalog = ({
    activeCategory,
    onCategoryChange,
    searchTerm,
    onSearchChange,
    sortOrder,
    onSortChange,
    resultCount,
}) => {
    return (
        <section className="container pt-5" id="shop" aria-labelledby="shop-title">
            <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
                <div>
                    <p className="text-uppercase text-secondary small fw-semibold mb-2">Good design, daily use</p>
                    <h2 className="display-6 fw-bold mb-0" id="shop-title">The everyday edit</h2>
                </div>
                <div className="input-group" style={{ maxWidth: "340px" }}>
                    <label className="visually-hidden" htmlFor="product-search">Search products</label>
                    <span className="input-group-text bg-white" aria-hidden="true">Search</span>
                    <input
                        className="form-control"
                        id="product-search"
                        type="search"
                        placeholder="Search the collection"
                        value={searchTerm}
                        onChange={(event) => onSearchChange(event.target.value)}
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
                            onClick={() => onCategoryChange(category)}
                        >
                            {category}
                        </button>
                    </li>
                ))}
            </ul>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="small text-secondary mb-0" aria-live="polite">{resultCount} items</p>
                <div className="d-flex align-items-center gap-2">
                    <label className="small text-secondary" htmlFor="product-sort">Sort by</label>
                    <select
                        className="form-select form-select-sm w-auto"
                        id="product-sort"
                        value={sortOrder}
                        onChange={(event) => onSortChange(event.target.value)}
                    >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: low to high</option>
                    </select>
                </div>
            </div>
        </section>
    );
};

export default ProductCatalog;

export default function InventoryFilters({
    search,
    onSearch,
    category,
    onCategoryChange,
    vendor,
    onVendorChange,
    stock,
    onStockChange,
    categories,
    vendors,
    onClear,
}) {
    return (
        <section className="dashboard-card p-3 mb-3" aria-label="Filter inventory">
            <div className="row g-2 align-items-end">
                <div className="col-md-6 col-xl-4">
                    <label className="form-label small fw-semibold" htmlFor="product-search">
                        Search catalog
                    </label>
                    <div className="input-group">
                        <span className="input-group-text bg-body">
                            <i className="bi bi-search" aria-hidden="true" />
                        </span>
                        <input
                            className="form-control"
                            id="product-search"
                            type="search"
                            placeholder="Product, SKU, or vendor..."
                            value={search}
                            onChange={(event) => onSearch(event.target.value)}
                        />
                    </div>
                </div>
                <div className="col-sm-6 col-xl-2">
                    <label className="form-label small fw-semibold" htmlFor="product-category">
                        Category
                    </label>
                    <select
                        id="product-category"
                        className="form-select"
                        value={category}
                        onChange={(event) => onCategoryChange(event.target.value)}
                    >
                        <option value="All">All categories</option>
                        {categories.map((value) => (
                            <option key={value}>{value}</option>
                        ))}
                    </select>
                </div>
                <div className="col-sm-6 col-xl-2">
                    <label className="form-label small fw-semibold" htmlFor="product-vendor">
                        Vendor
                    </label>
                    <select
                        id="product-vendor"
                        className="form-select"
                        value={vendor}
                        onChange={(event) => onVendorChange(event.target.value)}
                    >
                        <option value="All">All vendors</option>
                        {vendors.map((value) => (
                            <option key={value}>{value}</option>
                        ))}
                    </select>
                </div>
                <div className="col-sm-6 col-xl-2">
                    <label className="form-label small fw-semibold" htmlFor="stock-status">
                        Stock status
                    </label>
                    <select
                        id="stock-status"
                        className="form-select"
                        value={stock}
                        onChange={(event) => onStockChange(event.target.value)}
                    >
                        <option value="All">All stock</option>
                        <option>In stock</option>
                        <option>Low stock</option>
                        <option>Out of stock</option>
                    </select>
                </div>
                <div className="col-sm-6 col-xl-2 d-grid">
                    <button className="btn btn-outline-secondary" type="button" onClick={onClear}>
                        <i className="bi bi-arrow-counterclockwise me-1" aria-hidden="true" />
                        Reset
                    </button>
                </div>
            </div>
        </section>
    );
}

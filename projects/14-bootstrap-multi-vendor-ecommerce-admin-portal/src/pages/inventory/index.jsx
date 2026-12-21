import { useMemo, useState } from "react";
import InventoryFilters from "../../components/inventoryFilters/index.jsx";
import PageHeader from "../../components/pageHeader/index.jsx";
import Pagination from "../../components/pagination/index.jsx";
import ProductModal from "../../components/productModal/index.jsx";
import ProductTable from "../../components/productTable/index.jsx";
import { getStockState, productCategories } from "../../data/inventoryData.js";
import { initialVendors } from "../../data/vendorsData.js";
import { useInventory } from "../../hooks/useInventory.js";

const vendorNames = [...new Set(initialVendors.map((vendor) => vendor.name))];
const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

export default function Inventory() {
    const { products, saveProduct, updateStock } = useInventory();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [vendor, setVendor] = useState("All");
    const [stock, setStock] = useState("All");
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [modalVersion, setModalVersion] = useState(0);

    const filteredProducts = useMemo(
        () =>
            products.filter((product) => {
                const query = search.trim().toLowerCase();
                const matchesQuery =
                    !query ||
                    [product.name, product.sku, product.vendor].some((value) =>
                        value.toLowerCase().includes(query),
                    );
                return (
                    matchesQuery &&
                    (category === "All" || product.category === category) &&
                    (vendor === "All" || product.vendor === vendor) &&
                    (stock === "All" || getStockState(product) === stock)
                );
            }),
        [products, search, category, vendor, stock],
    );
    const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
    const visibleProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);
    const lowStockCount = products.filter(
        (product) => getStockState(product) === "Low stock",
    ).length;
    const outStockCount = products.filter(
        (product) => getStockState(product) === "Out of stock",
    ).length;
    const inventoryValue = products.reduce(
        (total, product) => total + product.price * product.stock,
        0,
    );
    const resetPageAnd = (setter) => (value) => {
        setter(value);
        setPage(1);
    };
    const openAdd = () => {
        setEditingProduct(null);
        setModalVersion((version) => version + 1);
        setModalOpen(true);
    };
    const openEdit = (product) => {
        setEditingProduct(product);
        setModalVersion((version) => version + 1);
        setModalOpen(true);
    };
    const closeModal = () => {
        setModalOpen(false);
        setEditingProduct(null);
    };
    const handleSave = (product) => {
        saveProduct(product);
        closeModal();
    };
    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setVendor("All");
        setStock("All");
        setPage(1);
    };

    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow="Catalog operations"
                title="Inventory"
                description="Keep product availability, seller listings, and reorder needs in view."
                actions={
                    <button className="btn btn-primary" type="button" onClick={openAdd}>
                        <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                        Add product
                    </button>
                }
            />
            <div className="alert alert-primary d-flex align-items-start gap-2 mb-4" role="note">
                <i className="bi bi-info-circle mt-1" aria-hidden="true" />
                <span>
                    Sample catalog only. Stock edits and new products are saved locally in this
                    browser for demonstration.
                </span>
            </div>
            <div className="row g-3 mb-4">
                {[
                    {
                        label: "Catalog items",
                        value: products.length,
                        icon: "bi-box-seam",
                        tone: "primary",
                    },
                    {
                        label: "Low stock",
                        value: lowStockCount,
                        icon: "bi-exclamation-triangle",
                        tone: "warning",
                    },
                    {
                        label: "Out of stock",
                        value: outStockCount,
                        icon: "bi-x-circle",
                        tone: "danger",
                    },
                    {
                        label: "Stock value",
                        value: currency.format(inventoryValue),
                        icon: "bi-currency-dollar",
                        tone: "success",
                    },
                ].map((item) => (
                    <div className="col-6 col-xl-3" key={item.label}>
                        <div className="dashboard-card p-3 h-100">
                            <div className="small text-body-secondary">{item.label}</div>
                            <div className="d-flex align-items-center justify-content-between mt-2">
                                <strong className="fs-4">{item.value}</strong>
                                <span
                                    className={`metric-icon bg-${item.tone}-subtle text-${item.tone}-emphasis`}
                                >
                                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <InventoryFilters
                search={search}
                onSearch={resetPageAnd(setSearch)}
                category={category}
                onCategoryChange={resetPageAnd(setCategory)}
                vendor={vendor}
                onVendorChange={resetPageAnd(setVendor)}
                stock={stock}
                onStockChange={resetPageAnd(setStock)}
                categories={productCategories}
                vendors={vendorNames}
                onClear={clearFilters}
            />
            <section className="dashboard-card overflow-hidden" aria-label="Product inventory">
                {visibleProducts.length ? (
                    <ProductTable
                        products={visibleProducts}
                        onEdit={openEdit}
                        onStockChange={updateStock}
                    />
                ) : (
                    <div className="text-center py-5 px-3">
                        <span className="metric-icon bg-primary-subtle text-primary-emphasis mb-3">
                            <i className="bi bi-box-seam" aria-hidden="true" />
                        </span>
                        <h2 className="h5 fw-bold">No products found</h2>
                        <p className="text-body-secondary">
                            Adjust your search or reset the filters to see more products.
                        </p>
                        <button
                            className="btn btn-outline-primary"
                            type="button"
                            onClick={clearFilters}
                        >
                            Reset filters
                        </button>
                    </div>
                )}
                <Pagination
                    currentPage={Math.min(page, pageCount)}
                    pageSize={pageSize}
                    totalItems={filteredProducts.length}
                    itemLabel="products"
                    onPageChange={(nextPage) => setPage(Math.min(Math.max(nextPage, 1), pageCount))}
                    onPageSizeChange={(nextSize) => {
                        setPageSize(nextSize);
                        setPage(1);
                    }}
                />
            </section>
            <ProductModal
                key={modalVersion}
                show={modalOpen}
                product={editingProduct}
                categories={productCategories}
                vendors={vendorNames}
                onClose={closeModal}
                onSave={handleSave}
            />
        </div>
    );
}

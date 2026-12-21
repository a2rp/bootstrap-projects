export const productCategories = ["Home & Living", "Accessories", "Wellness", "Technology"];

export const initialProducts = [
    { id: "PR-1001", name: "Arc desk lamp", sku: "EVG-LMP-01", vendor: "Evergreen Home", category: "Home & Living", price: 84, stock: 42, reorderAt: 12, status: "Active", icon: "bi-lightbulb" },
    { id: "PR-1002", name: "Linen throw blanket", sku: "CED-TXT-18", vendor: "Cedar & Coast", category: "Home & Living", price: 68, stock: 8, reorderAt: 10, status: "Active", icon: "bi-layers" },
    { id: "PR-1003", name: "Everyday carry tote", sku: "STF-BAG-03", vendor: "Studio Form", category: "Accessories", price: 42, stock: 56, reorderAt: 15, status: "Active", icon: "bi-handbag" },
    { id: "PR-1004", name: "Stoneware mug set", sku: "EVG-KIT-04", vendor: "Evergreen Home", category: "Home & Living", price: 38, stock: 5, reorderAt: 8, status: "Active", icon: "bi-cup-hot" },
    { id: "PR-1005", name: "Focus timer", sku: "NST-TEC-02", vendor: "Northstar Supply", category: "Technology", price: 54, stock: 31, reorderAt: 10, status: "Active", icon: "bi-stopwatch" },
    { id: "PR-1006", name: "Cedar candle trio", sku: "CED-WEL-09", vendor: "Cedar & Coast", category: "Wellness", price: 46, stock: 0, reorderAt: 8, status: "Paused", icon: "bi-fire" },
    { id: "PR-1007", name: "Modular wall shelf", sku: "EVG-HOM-22", vendor: "Evergreen Home", category: "Home & Living", price: 129, stock: 17, reorderAt: 6, status: "Active", icon: "bi-bookshelf" },
    { id: "PR-1008", name: "Wireless charging pad", sku: "NST-TEC-11", vendor: "Northstar Supply", category: "Technology", price: 32, stock: 19, reorderAt: 9, status: "Active", icon: "bi-battery-charging" },
    { id: "PR-1009", name: "Everyday water bottle", sku: "STF-WEL-05", vendor: "Studio Form", category: "Wellness", price: 28, stock: 9, reorderAt: 12, status: "Active", icon: "bi-droplet" },
    { id: "PR-1010", name: "Canvas weekender", sku: "CED-BAG-17", vendor: "Cedar & Coast", category: "Accessories", price: 112, stock: 24, reorderAt: 8, status: "Active", icon: "bi-bag" },
    { id: "PR-1011", name: "Compact bluetooth speaker", sku: "NST-AUD-07", vendor: "Northstar Supply", category: "Technology", price: 78, stock: 14, reorderAt: 7, status: "Active", icon: "bi-speaker" },
    { id: "PR-1012", name: "Ceramic planter", sku: "EVG-GRD-15", vendor: "Evergreen Home", category: "Home & Living", price: 36, stock: 3, reorderAt: 8, status: "Active", icon: "bi-flower1" },
];

export const getStockState = (product) => {
    if (product.stock <= 0) return "Out of stock";
    if (product.stock <= product.reorderAt) return "Low stock";
    return "In stock";
};

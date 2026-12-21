export const dashboardMetrics = [
    {
        label: "Gross sales",
        value: "$84,290",
        change: "+12.8%",
        trend: "up",
        period: "vs. previous month",
        icon: "bi-currency-dollar",
        tone: "primary",
    },
    {
        label: "Marketplace orders",
        value: "1,284",
        change: "+8.2%",
        trend: "up",
        period: "vs. previous month",
        icon: "bi-bag-check",
        tone: "success",
    },
    {
        label: "Active vendors",
        value: "86",
        change: "+4.7%",
        trend: "up",
        period: "vs. previous month",
        icon: "bi-shop-window",
        tone: "info",
    },
    {
        label: "Open fulfillment",
        value: "37",
        change: "-3.1%",
        trend: "down",
        period: "vs. previous month",
        icon: "bi-box-seam",
        tone: "warning",
    },
];

export const revenueSeries = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    sales: [38, 42, 39, 51, 49, 57, 53, 65, 61, 72, 68, 84],
    orders: [21, 24, 22, 29, 28, 32, 30, 36, 35, 40, 38, 46],
};

export const salesChannels = [
    { label: "Direct storefront", share: 38, amount: "$32,030", color: "#3157d5" },
    { label: "Marketplace search", share: 27, amount: "$22,758", color: "#10846e" },
    { label: "Social referrals", share: 21, amount: "$17,701", color: "#f0a43a" },
    { label: "Partner links", share: 14, amount: "$11,801", color: "#8a6de9" },
];

export const dashboardAlerts = [
    {
        id: "stock",
        title: "4 products are running low",
        detail: "Review stock before the next order cycle.",
        time: "12 min ago",
        icon: "bi-exclamation-triangle",
        tone: "warning",
        to: "/inventory",
    },
    {
        id: "vendor-review",
        title: "Vendor approval is pending",
        detail: "North Peak Goods submitted an application.",
        time: "46 min ago",
        icon: "bi-person-check",
        tone: "primary",
        to: "/vendors",
    },
    {
        id: "payout-ready",
        title: "Weekly payout batch is ready",
        detail: "12 vendors are included in this demo batch.",
        time: "1 hour ago",
        icon: "bi-credit-card",
        tone: "success",
        to: "/analytics",
    },
];

export const recentActivity = [
    {
        id: "activity-1",
        title: "Order received",
        detail: "Order #ML-2048 · Maya Patel",
        amount: "$284.00",
        time: "8 min ago",
        icon: "bi-bag-plus",
        tone: "primary",
    },
    {
        id: "activity-2",
        title: "Payment captured",
        detail: "Order #ML-2045 · Daniel Kim",
        amount: "$96.50",
        time: "34 min ago",
        icon: "bi-credit-card-2-front",
        tone: "success",
    },
    {
        id: "activity-3",
        title: "Vendor joined",
        detail: "Evergreen Home · 14 products",
        amount: "New",
        time: "1 hour ago",
        icon: "bi-shop",
        tone: "info",
    },
];

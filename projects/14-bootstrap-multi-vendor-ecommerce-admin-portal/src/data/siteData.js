export const siteData = {
    name: "Marketlane",
    descriptor: "Marketplace operations",
    tagline: "A clear view of every seller, order, and product.",
    profile: {
        name: "Ashish Ranjan",
        role: "Workspace admin",
        image: "/profile.png",
    },
    profileUrl: "https://ashishranjan.net",
    navigation: [
        { label: "Overview", to: "/overview", icon: "bi-grid-1x2-fill" },
        { label: "Orders", to: "/orders", icon: "bi-receipt" },
        { label: "Inventory", to: "/inventory", icon: "bi-box-seam" },
        { label: "Vendors", to: "/vendors", icon: "bi-shop" },
        { label: "Analytics", to: "/analytics", icon: "bi-bar-chart-line" },
    ],
    supportLinks: [
        { label: "Settings", to: "/settings", icon: "bi-gear" },
        { label: "Help center", to: "#help", icon: "bi-question-circle" },
    ],
    footerText: "Sample marketplace workspace for demonstration.",
    notifications: [
        {
            id: "low-stock",
            title: "Low-stock review",
            detail: "4 products need attention.",
            time: "12 min ago",
            tone: "warning",
            icon: "bi-exclamation-triangle",
        },
        {
            id: "payout",
            title: "Vendor payout ready",
            detail: "The weekly payout batch is prepared.",
            time: "1 hour ago",
            tone: "success",
            icon: "bi-check2-circle",
        },
        {
            id: "vendor",
            title: "Vendor application received",
            detail: "A new seller is awaiting review.",
            time: "3 hours ago",
            tone: "primary",
            icon: "bi-person-plus",
        },
    ],
};

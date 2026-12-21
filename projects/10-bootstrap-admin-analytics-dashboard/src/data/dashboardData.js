export const kpiData = [
    {
        label: "Total revenue",
        value: "$48,294",
        change: "+12.8%",
        detail: "vs. last month",
        icon: "bi-currency-dollar",
        tone: "success",
        trend: "up",
    },
    {
        label: "Active customers",
        value: "2,840",
        change: "+8.2%",
        detail: "vs. last month",
        icon: "bi-people",
        tone: "primary",
        trend: "up",
    },
    {
        label: "Orders completed",
        value: "1,492",
        change: "+5.4%",
        detail: "vs. last month",
        icon: "bi-bag-check",
        tone: "warning",
        trend: "up",
    },
    {
        label: "Refund rate",
        value: "1.8%",
        change: "-0.6%",
        detail: "vs. last month",
        icon: "bi-arrow-counterclockwise",
        tone: "info",
        trend: "down",
    },
];

export const revenueChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    revenue: [24000, 27500, 25800, 32000, 30100, 36500, 34200, 39800, 37100, 42700, 40500, 48294],
    expenses: [14200, 15600, 14900, 17800, 17200, 19600, 18700, 20900, 20400, 22800, 21900, 24800],
};

export const trafficChartData = [
    { label: "Direct", value: 38, color: "#635bff" },
    { label: "Organic search", value: 27, color: "#16a085" },
    { label: "Referral", value: 21, color: "#f4a261" },
    { label: "Social", value: 14, color: "#4f9cf9" },
];

export const activityData = [
    {
        title: "New order received",
        detail: "Order #NS-1048 · 8 minutes ago",
        icon: "bi-bag-plus",
        tone: "primary",
    },
    {
        title: "Payment completed",
        detail: "Maya Patel · $284.00 · 34 minutes ago",
        icon: "bi-credit-card-2-front",
        tone: "success",
    },
    {
        title: "Subscription renewed",
        detail: "Acme Studio · 1 hour ago",
        icon: "bi-arrow-repeat",
        tone: "info",
    },
];

export const alertData = [
    {
        title: "Inventory is running low",
        detail: "4 products need a restock review.",
        time: "12 min ago",
        icon: "bi-exclamation-triangle",
        tone: "warning",
    },
    {
        title: "Weekly report is ready",
        detail: "Your performance summary is available.",
        time: "1 hour ago",
        icon: "bi-file-earmark-check",
        tone: "success",
    },
    {
        title: "New team member invited",
        detail: "A workspace invitation is pending.",
        time: "3 hours ago",
        icon: "bi-person-plus",
        tone: "primary",
    },
];

export const dateRanges = ["Last 7 days", "Last 30 days", "Last 90 days", "This year"];

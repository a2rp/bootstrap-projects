export const colorSwatches = [
    { name: "Brand violet", token: "--forma-brand", value: "#5B4BDB", className: "bg-primary" },
    { name: "Brand deep", token: "--forma-brand-strong", value: "#4434BF", className: "bg-dark" },
    { name: "Accent teal", token: "--forma-accent", value: "#0F766E", className: "bg-success" },
    { name: "Canvas", token: "--forma-canvas", value: "#F5F7FB", className: "bg-light" },
    { name: "Ink", token: "--forma-ink", value: "#172033", className: "bg-secondary" },
];

export const typeScale = [
    { label: "Display", sample: "Aa", className: "display-4", size: "clamp(2.5rem, 6vw, 4rem)" },
    { label: "Heading 1", sample: "Clear hierarchy", className: "h1", size: "2.5rem" },
    { label: "Heading 2", sample: "Helpful structure", className: "h2", size: "2rem" },
    {
        label: "Body",
        sample: "Readable text supports every interface decision.",
        className: "fs-6",
        size: "1rem",
    },
];

export const spacingScale = [
    { token: "space-1", value: "0.25rem", width: "25%" },
    { token: "space-2", value: "0.5rem", width: "40%" },
    { token: "space-3", value: "1rem", width: "58%" },
    { token: "space-4", value: "1.5rem", width: "75%" },
    { token: "space-5", value: "3rem", width: "100%" },
];

export const shapeTokens = [
    { label: "Small", value: "8px", radius: "8px" },
    { label: "Medium", value: "12px", radius: "12px" },
    { label: "Large", value: "16px", radius: "16px" },
];

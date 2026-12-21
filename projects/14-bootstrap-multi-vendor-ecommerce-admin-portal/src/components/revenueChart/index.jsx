import { useMemo } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    Filler,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export default function RevenueChart({ series, compact = false }) {
    const data = useMemo(
        () => ({
            labels: series.labels,
            datasets: [
                {
                    label: "Gross sales",
                    data: series.sales,
                    borderColor: "#3157d5",
                    backgroundColor: "rgba(49, 87, 213, 0.10)",
                    fill: true,
                    tension: 0.36,
                    borderWidth: 3,
                    pointRadius: 2,
                    pointHoverRadius: 5,
                },
                {
                    label: "Orders",
                    data: series.orders,
                    borderColor: "#10846e",
                    backgroundColor: "transparent",
                    tension: 0.36,
                    borderWidth: 2,
                    pointRadius: 1,
                    pointHoverRadius: 4,
                },
            ],
        }),
        [series],
    );
    const options = useMemo(
        () => ({
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "index", intersect: false },
            plugins: {
                legend: {
                    position: "top",
                    align: "end",
                    labels: { usePointStyle: true, boxWidth: 7, boxHeight: 7 },
                },
                tooltip: {
                    callbacks: {
                        label: (context) =>
                            `${context.dataset.label}: ${context.dataset.label === "Gross sales" ? "$" : ""}${context.parsed.y}${context.dataset.label === "Gross sales" ? "k" : " orders"}`,
                    },
                },
            },
            scales: {
                y: {
                    beginAtZero: true,
                    border: { display: false },
                    grid: { color: "#edf0f5" },
                    ticks: { callback: (value) => (compact ? `$${value}k` : value) },
                },
                x: { border: { display: false }, grid: { display: false } },
            },
        }),
        [compact],
    );

    return (
        <div
            className="chart-wrap"
            role="img"
            aria-label="Line chart showing sample gross sales and order volume over twelve months"
        >
            <Line data={data} options={options} />
            <span className="visually-hidden">
                Gross sales trend upward from 38 thousand dollars in January to 84 thousand dollars
                in December in this illustrative dataset.
            </span>
        </div>
    );
}

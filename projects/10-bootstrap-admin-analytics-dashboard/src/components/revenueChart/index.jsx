import {
    CategoryScale,
    Chart as ChartJS,
    Filler,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { revenueChartData } from "../../data/dashboardData.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
        legend: { display: false },
        tooltip: {
            callbacks: {
                label: (context) =>
                    `${context.dataset.label}: $${context.parsed.y.toLocaleString()}`,
            },
        },
    },
    scales: {
        x: { grid: { display: false }, border: { display: false }, ticks: { color: "#7c8495" } },
        y: {
            beginAtZero: true,
            border: { display: false },
            grid: { color: "#eef0f4" },
            ticks: { color: "#7c8495", callback: (value) => `$${Number(value) / 1000}k` },
        },
    },
};

export default function RevenueChart({ chartHeight = 280 }) {
    const data = {
        labels: revenueChartData.labels,
        datasets: [
            {
                label: "Revenue",
                data: revenueChartData.revenue,
                borderColor: "#635bff",
                backgroundColor: "rgba(99, 91, 255, 0.10)",
                fill: true,
                tension: 0.38,
                pointRadius: 0,
                pointHoverRadius: 5,
                borderWidth: 3,
            },
            {
                label: "Expenses",
                data: revenueChartData.expenses,
                borderColor: "#16a085",
                backgroundColor: "transparent",
                fill: false,
                tension: 0.38,
                pointRadius: 0,
                pointHoverRadius: 5,
                borderWidth: 2,
            },
        ],
    };

    return (
        <section
            className="card h-100 border-0 shadow-sm rounded-4"
            aria-labelledby="revenue-chart-title"
        >
            <div className="card-body p-3 p-xl-4">
                <div className="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-4">
                    <div>
                        <h2 id="revenue-chart-title" className="h5 fw-bold mb-1">
                            Revenue overview
                        </h2>
                        <p className="small text-secondary mb-0">
                            Revenue and expenses throughout the year
                        </p>
                    </div>
                    <div className="d-flex gap-3 small text-secondary">
                        <span>
                            <i className="bi bi-circle-fill text-primary me-1" aria-hidden="true" />
                            Revenue
                        </span>
                        <span>
                            <i className="bi bi-circle-fill text-success me-1" aria-hidden="true" />
                            Expenses
                        </span>
                    </div>
                </div>
                <div
                    role="img"
                    aria-label="Line chart comparing monthly revenue and expenses from January to December"
                >
                    <div style={{ height: `${chartHeight}px` }}>
                        <Line data={data} options={chartOptions} />
                    </div>
                </div>
            </div>
        </section>
    );
}

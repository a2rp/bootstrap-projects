import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { trafficChartData } from "../../data/dashboardData.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (context) => `${context.label}: ${context.parsed}%` } },
    },
};

export default function TrafficChart() {
    const data = {
        labels: trafficChartData.map((item) => item.label),
        datasets: [
            {
                data: trafficChartData.map((item) => item.value),
                backgroundColor: trafficChartData.map((item) => item.color),
                borderWidth: 0,
                hoverOffset: 5,
            },
        ],
    };

    return (
        <section
            className="card h-100 border-0 shadow-sm rounded-4"
            aria-labelledby="traffic-chart-title"
        >
            <div className="card-body p-3 p-xl-4">
                <div className="mb-3">
                    <h2 id="traffic-chart-title" className="h5 fw-bold mb-1">
                        Traffic sources
                    </h2>
                    <p className="small text-secondary mb-0">Where your visitors find you</p>
                </div>
                <div
                    className="position-relative mx-auto"
                    style={{ height: "210px", maxWidth: "240px" }}
                    role="img"
                    aria-label="Doughnut chart showing direct traffic at 38 percent, organic search at 27 percent, referral at 21 percent, and social at 14 percent"
                >
                    <Doughnut data={data} options={options} />
                    <div className="position-absolute top-50 start-50 translate-middle text-center">
                        <div className="h3 fw-bold mb-0">12.4k</div>
                        <div className="small text-secondary">visitors</div>
                    </div>
                </div>
                <div className="d-flex flex-column gap-2 mt-3">
                    {trafficChartData.map((item) => (
                        <div
                            className="d-flex align-items-center justify-content-between small"
                            key={item.label}
                        >
                            <span className="text-secondary">
                                <i
                                    className="bi bi-circle-fill me-2"
                                    style={{ color: item.color }}
                                    aria-hidden="true"
                                />
                                {item.label}
                            </span>
                            <span className="fw-semibold">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

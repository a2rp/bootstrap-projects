import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip);

export default function SalesChannelChart({ channels }) {
    const data = {
        labels: channels.map((channel) => channel.label),
        datasets: [
            {
                data: channels.map((channel) => channel.share),
                backgroundColor: channels.map((channel) => channel.color),
                borderWidth: 0,
                hoverOffset: 5,
            },
        ],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (context) => `${context.label}: ${context.parsed}%` } },
        },
    };

    return (
        <div className="row align-items-center g-4">
            <div className="col-sm-5">
                <div
                    className="chart-wrap"
                    style={{ minHeight: 220 }}
                    role="img"
                    aria-label="Doughnut chart of sample sales share by channel"
                >
                    <Doughnut data={data} options={options} />
                </div>
                <span className="visually-hidden">
                    {channels
                        .map((channel) => `${channel.label} ${channel.share} percent`)
                        .join(", ")}
                </span>
            </div>
            <div className="col-sm-7">
                <ul className="list-unstyled mb-0 d-grid gap-3">
                    {channels.map((channel) => (
                        <li
                            className="d-flex align-items-center justify-content-between gap-3"
                            key={channel.label}
                        >
                            <span className="d-flex align-items-center gap-2 min-w-0">
                                <span
                                    className="rounded-circle flex-shrink-0"
                                    style={{
                                        width: 10,
                                        height: 10,
                                        backgroundColor: channel.color,
                                    }}
                                />
                                <span className="small text-truncate">{channel.label}</span>
                            </span>
                            <span className="text-end">
                                <span className="d-block fw-semibold small">{channel.share}%</span>
                                <span className="d-block small text-body-secondary">
                                    {channel.amount}
                                </span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

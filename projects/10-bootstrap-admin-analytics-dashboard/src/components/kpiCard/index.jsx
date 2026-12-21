export default function KpiCard({ metric }) {
    const trendClass = metric.trend === "up" ? "text-success" : "text-success";

    return (
        <article className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body p-3 p-xl-4">
                <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
                    <span className="small fw-medium text-secondary">{metric.label}</span>
                    <span
                        className={`d-inline-flex align-items-center justify-content-center rounded-3 bg-${metric.tone}-subtle text-${metric.tone} p-2`}
                    >
                        <i className={`bi ${metric.icon} fs-5`} aria-hidden="true" />
                    </span>
                </div>
                <div className="h3 fw-bold text-dark mb-2">{metric.value}</div>
                <div className="d-flex align-items-center gap-2 small">
                    <span className={`${trendClass} fw-semibold`}>
                        <i
                            className={`bi bi-arrow-${metric.trend === "up" ? "up" : "down"}-right me-1`}
                            aria-hidden="true"
                        />
                        {metric.change}
                    </span>
                    <span className="text-secondary">{metric.detail}</span>
                </div>
            </div>
        </article>
    );
}

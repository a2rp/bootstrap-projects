const toneClasses = {
    primary: "bg-primary-subtle text-primary-emphasis",
    success: "bg-success-subtle text-success-emphasis",
    info: "bg-info-subtle text-info-emphasis",
    warning: "bg-warning-subtle text-warning-emphasis",
};

export default function KpiCard({ metric }) {
    const positive = metric.trend === "up";
    return (
        <article className="dashboard-card metric-card p-3 p-xl-4 h-100">
            <div className="d-flex align-items-start justify-content-between gap-3">
                <div>
                    <div className="small text-body-secondary mb-2">{metric.label}</div>
                    <div className="fs-3 fw-bold lh-1">{metric.value}</div>
                </div>
                <span className={`metric-icon ${toneClasses[metric.tone] || toneClasses.primary}`}>
                    <i className={`bi ${metric.icon} fs-5`} aria-hidden="true" />
                </span>
            </div>
            <div className="d-flex align-items-center gap-2 mt-4 small">
                <span className={positive ? "text-success fw-semibold" : "text-danger fw-semibold"}>
                    <i
                        className={`bi ${positive ? "bi-arrow-up-right" : "bi-arrow-down-right"} me-1`}
                        aria-hidden="true"
                    />
                    {metric.change}
                </span>
                <span className="text-body-secondary">{metric.period}</span>
            </div>
        </article>
    );
}

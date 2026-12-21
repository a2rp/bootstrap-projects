import { Link } from "react-router-dom";

const toneClasses = {
    warning: "bg-warning-subtle text-warning-emphasis",
    primary: "bg-primary-subtle text-primary-emphasis",
    success: "bg-success-subtle text-success-emphasis",
};

export default function AlertsPanel({ alerts }) {
    return (
        <section className="dashboard-card p-3 p-xl-4 h-100" aria-labelledby="alerts-title">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
                <h2 id="alerts-title" className="h5 fw-bold mb-0">
                    Alerts &amp; updates
                </h2>
                <Link className="small text-decoration-none" to="/inventory">
                    View all <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                </Link>
            </div>
            <div className="d-grid">
                {alerts.map((alert) => (
                    <Link
                        className="text-decoration-none text-body py-3 border-bottom"
                        to={alert.to}
                        key={alert.id}
                    >
                        <div className="d-flex align-items-start gap-3">
                            <span
                                className={`metric-icon flex-shrink-0 ${toneClasses[alert.tone] || toneClasses.primary}`}
                            >
                                <i className={`bi ${alert.icon}`} aria-hidden="true" />
                            </span>
                            <span className="flex-grow-1 min-w-0">
                                <span className="d-flex justify-content-between gap-2">
                                    <span className="fw-semibold small">{alert.title}</span>
                                    <span className="small text-body-secondary flex-shrink-0">
                                        {alert.time}
                                    </span>
                                </span>
                                <span className="d-block small text-body-secondary mt-1">
                                    {alert.detail}
                                </span>
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

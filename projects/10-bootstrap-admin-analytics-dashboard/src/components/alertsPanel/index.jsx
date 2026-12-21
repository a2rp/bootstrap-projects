import { activityData, alertData } from "../../data/dashboardData.js";

function UpdateList({ items, kind }) {
    return (
        <div className="list-group list-group-flush">
            {items.map((item) => (
                <div className="list-group-item px-0 py-3" key={item.title}>
                    <div className="d-flex align-items-start gap-3">
                        <span className={`rounded-3 bg-${item.tone}-subtle text-${item.tone} p-2`}>
                            <i className={`bi ${item.icon}`} aria-hidden="true" />
                        </span>
                        <div className="flex-grow-1 min-w-0">
                            <div className="d-flex justify-content-between align-items-start gap-2">
                                <span className="small fw-semibold">{item.title}</span>
                                {kind === "alert" && (
                                    <span className="small text-secondary text-nowrap">
                                        {item.time}
                                    </span>
                                )}
                            </div>
                            <p className="small text-secondary mb-0 mt-1">{item.detail}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function AlertsPanel() {
    return (
        <section className="row g-3 mb-4" aria-label="Alerts and recent activity">
            <div className="col-12 col-xl-7">
                <div className="card h-100 border-0 shadow-sm rounded-4">
                    <div className="card-body p-3 p-xl-4">
                        <div className="d-flex align-items-center justify-content-between mb-1">
                            <h2 className="h5 fw-bold mb-0">Alerts & updates</h2>
                            <a href="#alerts" className="small text-decoration-none">
                                View all <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                            </a>
                        </div>
                        <UpdateList items={alertData} kind="alert" />
                    </div>
                </div>
            </div>
            <div className="col-12 col-xl-5">
                <div className="card h-100 border-0 shadow-sm rounded-4">
                    <div className="card-body p-3 p-xl-4">
                        <div className="d-flex align-items-center justify-content-between mb-1">
                            <h2 className="h5 fw-bold mb-0">Recent activity</h2>
                            <button
                                type="button"
                                className="btn btn-sm btn-light"
                                aria-label="More activity options"
                            >
                                <i className="bi bi-three-dots" aria-hidden="true" />
                            </button>
                        </div>
                        <UpdateList items={activityData} kind="activity" />
                    </div>
                </div>
            </div>
        </section>
    );
}

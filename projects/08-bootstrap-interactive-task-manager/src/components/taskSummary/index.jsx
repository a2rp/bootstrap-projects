function TaskSummary({ tasks }) {
    const completedCount = tasks.filter((task) => task.completed).length;
    const activeCount = tasks.length - completedCount;
    const completionPercent =
        tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

    const summaryItems = [
        { label: "All tasks", count: tasks.length, icon: "bi-list-task", tone: "primary" },
        { label: "To do", count: activeCount, icon: "bi-circle", tone: "warning" },
        { label: "Completed", count: completedCount, icon: "bi-check-circle", tone: "success" },
    ];

    return (
        <section className="container pb-5" aria-label="Task summary">
            <div className="row g-3">
                {summaryItems.map((item) => (
                    <div className="col-sm-6 col-lg-4" key={item.label}>
                        <article className="card h-100 shadow-sm">
                            <div className="card-body d-flex align-items-center gap-3 p-4">
                                <span
                                    className={`rounded-3 bg-${item.tone}-subtle text-${item.tone} p-3`}
                                    aria-hidden="true"
                                >
                                    <i className={`bi ${item.icon} fs-5`} />
                                </span>
                                <div>
                                    <p className="small text-body-secondary mb-1">{item.label}</p>
                                    <p className="h3 fw-bold mb-0">{item.count}</p>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
            <div className="d-flex justify-content-between align-items-center small text-body-secondary mt-4 mb-2">
                <span>Progress</span>
                <span>{completionPercent}% complete</span>
            </div>
            <div
                className="progress"
                role="progressbar"
                aria-label="Task completion progress"
                aria-valuenow={completionPercent}
                aria-valuemin="0"
                aria-valuemax="100"
            >
                <div
                    className="progress-bar bg-success"
                    style={{ width: `${completionPercent}%` }}
                />
            </div>
        </section>
    );
}

export default TaskSummary;

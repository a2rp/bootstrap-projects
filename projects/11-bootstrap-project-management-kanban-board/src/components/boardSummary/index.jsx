const today = new Date();
today.setHours(0, 0, 0, 0);

function isOverdue(task) {
    if (!task.dueDate || task.status === "done") return false;
    const dueDate = new Date(`${task.dueDate}T00:00:00`);
    return !Number.isNaN(dueDate.getTime()) && dueDate < today;
}

export default function BoardSummary({ tasks }) {
    const items = [
        { label: "All tasks", value: tasks.length, icon: "bi-grid", tone: "primary" },
        {
            label: "In progress",
            value: tasks.filter((task) => task.status === "in-progress").length,
            icon: "bi-arrow-repeat",
            tone: "info",
        },
        {
            label: "Past due",
            value: tasks.filter(isOverdue).length,
            icon: "bi-calendar-x",
            tone: "danger",
        },
        {
            label: "Completed",
            value: tasks.filter((task) => task.status === "done").length,
            icon: "bi-check2-circle",
            tone: "success",
        },
    ];

    return (
        <section className="row row-cols-2 row-cols-xl-4 g-3 mb-4" aria-label="Board task summary">
            {items.map((item) => (
                <div className="col" key={item.label}>
                    <article className="card border-0 shadow-sm h-100">
                        <div className="card-body d-flex align-items-center gap-3">
                            <span
                                className={`d-inline-flex align-items-center justify-content-center rounded-3 bg-${item.tone}-subtle text-${item.tone} flex-shrink-0`}
                                style={{ width: 46, height: 46 }}
                            >
                                <i className={`bi ${item.icon} fs-5`} aria-hidden="true" />
                            </span>
                            <div>
                                <div className="text-body-secondary small">{item.label}</div>
                                <div className="fs-4 fw-bold lh-1 mt-1">{item.value}</div>
                            </div>
                        </div>
                    </article>
                </div>
            ))}
        </section>
    );
}

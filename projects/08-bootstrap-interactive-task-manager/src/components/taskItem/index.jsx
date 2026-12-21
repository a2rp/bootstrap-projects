const priorityStyles = {
    Low: "text-bg-secondary",
    Medium: "text-bg-warning",
    High: "text-bg-danger",
};

function formatDueDate(dueDate) {
    if (!dueDate) return null;

    const date = new Date(`${dueDate}T00:00:00`);
    if (Number.isNaN(date.getTime())) return null;

    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
    const dueDateLabel = formatDueDate(task.dueDate);

    return (
        <article className={`card ${task.completed ? "bg-body-tertiary" : ""}`}>
            <div className="card-body p-3 p-lg-4">
                <div className="d-flex align-items-start gap-3">
                    <input
                        className="form-check-input flex-shrink-0 mt-1"
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggle(task.id)}
                        aria-label={`${task.completed ? "Reopen" : "Complete"} ${task.title}`}
                    />
                    <div className="flex-grow-1">
                        <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                            <h3
                                className={`h6 fw-semibold mb-0 ${task.completed ? "text-decoration-line-through text-body-secondary" : ""}`}
                            >
                                {task.title}
                            </h3>
                            <span
                                className={`badge rounded-pill ${priorityStyles[task.priority] ?? "text-bg-secondary"}`}
                            >
                                {task.priority} priority
                            </span>
                        </div>
                        {task.description && (
                            <p className="text-body-secondary small mb-2">{task.description}</p>
                        )}
                        <div className="d-flex flex-wrap align-items-center gap-2 small text-body-secondary">
                            <span className="badge border text-body-secondary fw-normal">
                                {task.category}
                            </span>
                            {dueDateLabel && (
                                <span>
                                    <i className="bi bi-calendar3 me-1" aria-hidden="true" />
                                    Due {dueDateLabel}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="d-flex align-items-center gap-1">
                        <button
                            className="btn btn-sm btn-outline-secondary"
                            type="button"
                            onClick={() => onEdit(task)}
                            aria-label={`Edit ${task.title}`}
                            title="Edit task"
                        >
                            <i className="bi bi-pencil" aria-hidden="true" />
                        </button>
                        <button
                            className="btn btn-sm btn-outline-danger"
                            type="button"
                            onClick={() => onDelete(task)}
                            aria-label={`Delete ${task.title}`}
                            title="Delete task"
                        >
                            <i className="bi bi-trash3" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default TaskItem;

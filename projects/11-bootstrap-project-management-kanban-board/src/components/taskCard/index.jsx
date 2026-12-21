import { useRef } from "react";
import { Dropdown } from "bootstrap";
import { useDraggable } from "@dnd-kit/react";
import { assignees, priorities } from "../../data/boardData.js";

function formatDate(dateValue) {
    if (!dateValue) return "No due date";
    const date = new Date(`${dateValue}T00:00:00`);
    return Number.isNaN(date.getTime())
        ? "No due date"
        : new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);
}

export default function TaskCard({ task, onEdit, onDelete, onToggleComplete }) {
    const { ref, handleRef, isDragging } = useDraggable({ id: task.id });
    const actionsButtonRef = useRef(null);
    const closeActionsMenu = () => Dropdown.getOrCreateInstance(actionsButtonRef.current).hide();
    const assignee = assignees.find((person) => person.id === task.assigneeId);
    const priority = priorities.find((item) => item.value === task.priority) || priorities[2];
    const date = task.dueDate ? new Date(`${task.dueDate}T00:00:00`) : null;
    const isOverdue =
        date && date < new Date(new Date().setHours(0, 0, 0, 0)) && task.status !== "done";

    return (
        <article
            className={`card border-0 shadow-sm ${isDragging ? "opacity-50" : ""}`}
            ref={ref}
            aria-roledescription="draggable task card"
        >
            <div className="card-body p-3">
                <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                    <span
                        className={`badge bg-${priority.tone}-subtle text-${priority.tone} rounded-pill`}
                    >
                        <i className="bi bi-flag-fill me-1" aria-hidden="true" />
                        {priority.label}
                    </span>
                    <div className="d-flex align-items-center gap-1">
                        <button
                            type="button"
                            className="btn btn-sm btn-light text-body-secondary"
                            ref={handleRef}
                            aria-label={`Drag task: ${task.title}`}
                            title="Drag to move task"
                        >
                            <i className="bi bi-grip-vertical" aria-hidden="true" />
                        </button>
                        <div className="dropdown">
                            <button
                                className="btn btn-sm btn-light text-body-secondary"
                                type="button"
                                ref={actionsButtonRef}
                                aria-expanded="false"
                                aria-label={`Actions for ${task.title}`}
                                onClick={() =>
                                    Dropdown.getOrCreateInstance(actionsButtonRef.current).toggle()
                                }
                            >
                                <i className="bi bi-three-dots" aria-hidden="true" />
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end">
                                <li>
                                    <button
                                        type="button"
                                        className="dropdown-item"
                                        onClick={() => {
                                            closeActionsMenu();
                                            onEdit(task);
                                        }}
                                    >
                                        <i className="bi bi-pencil me-2" aria-hidden="true" />
                                        Edit task
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="dropdown-item"
                                        onClick={() => {
                                            closeActionsMenu();
                                            onToggleComplete(task);
                                        }}
                                    >
                                        <i
                                            className={`bi ${task.status === "done" ? "bi-arrow-counterclockwise" : "bi-check2-circle"} me-2`}
                                            aria-hidden="true"
                                        />
                                        {task.status === "done" ? "Reopen task" : "Mark complete"}
                                    </button>
                                </li>
                                <li>
                                    <hr className="dropdown-divider" />
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="dropdown-item text-danger"
                                        onClick={() => {
                                            closeActionsMenu();
                                            onDelete(task);
                                        }}
                                    >
                                        <i className="bi bi-trash me-2" aria-hidden="true" />
                                        Delete task
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <h3 className="h6 fw-semibold mb-2">{task.title}</h3>
                {task.description && (
                    <p className="text-body-secondary small mb-3">{task.description}</p>
                )}
                {task.labels?.length > 0 && (
                    <div className="d-flex flex-wrap gap-1 mb-3">
                        {task.labels.map((label) => (
                            <span
                                className="badge rounded-pill bg-body-secondary text-body-secondary fw-normal"
                                key={label}
                            >
                                {label}
                            </span>
                        ))}
                    </div>
                )}
                <div className="d-flex align-items-center justify-content-between gap-2 border-top pt-3">
                    <div className="d-flex align-items-center gap-2">
                        {assignee?.avatar ? (
                            <img
                                src={assignee.avatar}
                                alt=""
                                width="34"
                                height="24"
                                className="rounded-2 object-fit-contain bg-dark flex-shrink-0"
                            />
                        ) : (
                            <span
                                className="rounded-circle bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center fw-semibold small"
                                style={{ width: 30, height: 30 }}
                            >
                                {assignee?.initials || "--"}
                            </span>
                        )}
                        <span className="small text-body-secondary text-truncate">
                            {assignee?.name || "Unassigned"}
                        </span>
                    </div>
                    <span
                        className={`small text-nowrap ${isOverdue ? "text-danger fw-semibold" : "text-body-secondary"}`}
                    >
                        <i className="bi bi-calendar3 me-1" aria-hidden="true" />
                        {formatDate(task.dueDate)}
                    </span>
                </div>
            </div>
        </article>
    );
}

import { useDroppable } from "@dnd-kit/react";
import TaskCard from "../taskCard/index.jsx";

export default function BoardColumn({
    column,
    tasks,
    onAddTask,
    onEditTask,
    onDeleteTask,
    onToggleComplete,
}) {
    const { ref, isDropTarget } = useDroppable({ id: `column:${column.id}` });

    return (
        <section
            className={`rounded-4 p-3 border ${isDropTarget ? "border-primary border-2 bg-primary-subtle" : "border-light-subtle bg-body-tertiary"}`}
            ref={ref}
            aria-label={`${column.title} column with ${tasks.length} tasks`}
            style={{ minWidth: 300, maxWidth: 360, flex: "1 0 300px", minHeight: "55vh" }}
        >
            <header className="d-flex align-items-start justify-content-between gap-2 mb-3">
                <div>
                    <div className="d-flex align-items-center gap-2">
                        <span
                            className={`rounded-circle bg-${column.tone}`}
                            style={{ width: 9, height: 9 }}
                            aria-hidden="true"
                        />
                        <h2 className="h6 fw-bold mb-0">{column.title}</h2>
                        <span className="badge rounded-pill bg-white text-body-secondary border">
                            {tasks.length}
                        </span>
                    </div>
                    <p className="small text-body-secondary mb-0 mt-1">{column.description}</p>
                </div>
                <button
                    type="button"
                    className="btn btn-sm btn-light"
                    onClick={() => onAddTask(column.id)}
                    aria-label={`Add task to ${column.title}`}
                >
                    <i className="bi bi-plus-lg" aria-hidden="true" />
                </button>
            </header>
            <div className="d-flex flex-column gap-3">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={onEditTask}
                        onDelete={onDeleteTask}
                        onToggleComplete={onToggleComplete}
                    />
                ))}
                {tasks.length === 0 && (
                    <div className="text-center small text-body-secondary rounded-3 border border-secondary-subtle py-4 px-3">
                        Drop a task here or add one to this stage.
                    </div>
                )}
            </div>
        </section>
    );
}

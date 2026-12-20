import EmptyState from "../emptyState/index.jsx";
import TaskItem from "../taskItem/index.jsx";

function TaskList({
    tasks,
    hasAnyTasks,
    isFiltered,
    onAddTask,
    onClearFilters,
    onToggle,
    onEdit,
    onDelete,
}) {
    if (tasks.length === 0) {
        return (
            <EmptyState
                hasAnyTasks={hasAnyTasks}
                isFiltered={isFiltered}
                onAddTask={onAddTask}
                onClearFilters={onClearFilters}
            />
        );
    }

    return (
        <div className="vstack gap-3" aria-live="polite" aria-relevant="additions text">
            {tasks.map((task) => (
                <TaskItem
                    task={task}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    key={task.id}
                />
            ))}
        </div>
    );
}

export default TaskList;

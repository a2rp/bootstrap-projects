import { useMemo, useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import AnnouncementBar from "./components/announcementBar/index.jsx";
import BoardColumn from "./components/boardColumn/index.jsx";
import BoardHeader from "./components/boardHeader/index.jsx";
import BoardSummary from "./components/boardSummary/index.jsx";
import BoardToolbar from "./components/boardToolbar/index.jsx";
import DeleteTaskModal from "./components/deleteTaskModal/index.jsx";
import EmptyState from "./components/emptyState/index.jsx";
import Footer from "./components/footer/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import TaskModal from "./components/taskModal/index.jsx";
import { boardColumns } from "./data/boardData.js";
import { useBoardDragDrop } from "./hooks/useBoardDragDrop.js";
import { useTasks } from "./hooks/useTasks.js";

export default function App() {
    const { tasks, storageStatus, addTask, updateTask, deleteTask, setTaskStatus, moveTask } =
        useTasks();
    const { handleDragEnd } = useBoardDragDrop(moveTask);
    const [search, setSearch] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");
    const [assigneeFilter, setAssigneeFilter] = useState("");
    const [taskModalOpen, setTaskModalOpen] = useState(false);
    const [taskBeingEdited, setTaskBeingEdited] = useState(null);
    const [newTaskStatus, setNewTaskStatus] = useState("backlog");
    const [taskToDelete, setTaskToDelete] = useState(null);

    const filteredTasks = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesSearch =
                !normalizedSearch ||
                [task.title, task.description, ...(task.labels || [])].some((value) =>
                    value?.toLowerCase().includes(normalizedSearch),
                );
            const matchesPriority = !priorityFilter || task.priority === priorityFilter;
            const matchesAssignee = !assigneeFilter || task.assigneeId === assigneeFilter;
            return matchesSearch && matchesPriority && matchesAssignee;
        });
    }, [assigneeFilter, priorityFilter, search, tasks]);

    const openCreateModal = (status = "backlog") => {
        setTaskBeingEdited(null);
        setNewTaskStatus(status);
        setTaskModalOpen(true);
    };

    const openEditModal = (task) => {
        setTaskBeingEdited(task);
        setNewTaskStatus(task.status);
        setTaskModalOpen(true);
    };

    const closeTaskModal = () => {
        setTaskModalOpen(false);
        setTaskBeingEdited(null);
    };

    const handleTaskSubmit = (taskDetails) => {
        if (taskBeingEdited) updateTask(taskBeingEdited.id, taskDetails);
        else addTask(taskDetails);
        closeTaskModal();
    };

    const handleToggleComplete = (task) => {
        setTaskStatus(task.id, task.status === "done" ? "backlog" : "done");
    };

    const clearFilters = () => {
        setSearch("");
        setPriorityFilter("");
        setAssigneeFilter("");
    };

    return (
        <div className="min-vh-100 bg-body-tertiary text-body">
            <a
                className="visually-hidden-focusable position-absolute top-0 start-0 z-3 bg-white p-3"
                href="#main-content"
            >
                Skip to board
            </a>
            <Navigation />
            <AnnouncementBar storageStatus={storageStatus} />
            <main className="container-fluid px-3 px-lg-4 px-xxl-5 py-4 py-lg-5" id="main-content">
                <BoardHeader taskCount={tasks.length} onAddTask={openCreateModal} />
                <BoardSummary tasks={tasks} />
                <BoardToolbar
                    search={search}
                    onSearch={setSearch}
                    priority={priorityFilter}
                    onPriorityChange={setPriorityFilter}
                    assignee={assigneeFilter}
                    onAssigneeChange={setAssigneeFilter}
                    onClear={clearFilters}
                />
                <section id="board" aria-label="Project Kanban board">
                    <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                        <div className="small text-body-secondary">
                            <i className="bi bi-grip-vertical me-1" aria-hidden="true" />
                            Drag a task handle to move work between stages.
                        </div>
                        <span className="badge bg-white text-body-secondary border">
                            {filteredTasks.length} visible
                        </span>
                    </div>
                    {filteredTasks.length === 0 ? (
                        <EmptyState
                            hasFilters={Boolean(search || priorityFilter || assigneeFilter)}
                            onAddTask={openCreateModal}
                            onClear={clearFilters}
                        />
                    ) : (
                        <DragDropProvider onDragEnd={handleDragEnd}>
                            <div className="d-flex align-items-stretch gap-3 overflow-x-auto pb-3">
                                {boardColumns.map((column) => (
                                    <BoardColumn
                                        key={column.id}
                                        column={column}
                                        tasks={filteredTasks.filter(
                                            (task) => task.status === column.id,
                                        )}
                                        onAddTask={openCreateModal}
                                        onEditTask={openEditModal}
                                        onDeleteTask={setTaskToDelete}
                                        onToggleComplete={handleToggleComplete}
                                    />
                                ))}
                            </div>
                        </DragDropProvider>
                    )}
                </section>
                <Footer />
            </main>
            <TaskModal
                isOpen={taskModalOpen}
                task={taskBeingEdited}
                defaultStatus={newTaskStatus}
                onClose={closeTaskModal}
                onSubmit={handleTaskSubmit}
            />
            <DeleteTaskModal
                isOpen={Boolean(taskToDelete)}
                task={taskToDelete}
                onClose={() => setTaskToDelete(null)}
                onConfirm={(taskId) => {
                    if (taskId) deleteTask(taskId);
                    setTaskToDelete(null);
                }}
            />
        </div>
    );
}

import { useCallback, useMemo, useState } from "react";
import AnnouncementBar from "./components/announcementBar/index.jsx";
import DeleteTaskModal from "./components/deleteTaskModal/index.jsx";
import Footer from "./components/footer/index.jsx";
import Hero from "./components/hero/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import TaskFilters from "./components/taskFilters/index.jsx";
import TaskList from "./components/taskList/index.jsx";
import TaskModal from "./components/taskModal/index.jsx";
import TaskSummary from "./components/taskSummary/index.jsx";
import { useTasks } from "./hooks/useTasks.js";

function App() {
    const { tasks, addTask, updateTask, toggleTask, deleteTask } = useTasks();
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [taskToDelete, setTaskToDelete] = useState(null);

    const visibleTasks = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLocaleLowerCase();

        return tasks
            .filter((task) => {
                if (statusFilter === "active" && task.completed) return false;
                if (statusFilter === "completed" && !task.completed) return false;
                if (categoryFilter !== "all" && task.category !== categoryFilter) return false;

                if (normalizedSearch) {
                    const searchableText =
                        `${task.title} ${task.description} ${task.category}`.toLocaleLowerCase();
                    if (!searchableText.includes(normalizedSearch)) return false;
                }

                return true;
            })
            .sort(
                (firstTask, secondTask) =>
                    Number(firstTask.completed) - Number(secondTask.completed),
            );
    }, [categoryFilter, searchTerm, statusFilter, tasks]);

    const openNewTaskModal = useCallback(() => {
        setEditingTask(null);
        setIsTaskModalOpen(true);
    }, []);

    const openEditTaskModal = useCallback((task) => {
        setEditingTask(task);
        setIsTaskModalOpen(true);
    }, []);

    const closeTaskModal = useCallback(() => {
        setIsTaskModalOpen(false);
        setEditingTask(null);
    }, []);

    const handleTaskSubmit = useCallback(
        (taskDetails) => {
            if (editingTask) {
                updateTask(editingTask.id, taskDetails);
            } else {
                addTask(taskDetails);
            }
        },
        [addTask, editingTask, updateTask],
    );

    const closeDeleteModal = useCallback(() => setTaskToDelete(null), []);

    const clearFilters = useCallback(() => {
        setSearchTerm("");
        setStatusFilter("all");
        setCategoryFilter("all");
    }, []);

    const isFiltered =
        Boolean(searchTerm.trim()) || statusFilter !== "all" || categoryFilter !== "all";

    return (
        <div className="min-vh-100 d-flex flex-column bg-body">
            <AnnouncementBar />
            <Navigation />
            <main>
                <Hero onAddTask={openNewTaskModal} totalTasks={tasks.length} />
                <TaskSummary tasks={tasks} />
                <section
                    className="container pb-5"
                    id="task-board"
                    aria-labelledby="task-board-title"
                >
                    <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
                        <div>
                            <p className="small text-primary fw-semibold text-uppercase mb-2">
                                Your workspace
                            </p>
                            <h2 className="h2 fw-bold mb-1" id="task-board-title">
                                My tasks
                            </h2>
                            <p className="text-body-secondary mb-0">
                                A clear next step is a good place to begin.
                            </p>
                        </div>
                        <button
                            className="btn btn-primary"
                            type="button"
                            onClick={openNewTaskModal}
                        >
                            <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                            Add task
                        </button>
                    </div>
                    <TaskFilters
                        searchTerm={searchTerm}
                        onSearchChange={setSearchTerm}
                        statusFilter={statusFilter}
                        onStatusFilterChange={setStatusFilter}
                        categoryFilter={categoryFilter}
                        onCategoryFilterChange={setCategoryFilter}
                    />
                    <div className="d-flex justify-content-between align-items-center small text-body-secondary mb-3">
                        <span aria-live="polite">
                            Showing {visibleTasks.length} of {tasks.length}{" "}
                            {tasks.length === 1 ? "task" : "tasks"}
                        </span>
                        {isFiltered && (
                            <button
                                className="btn btn-link btn-sm p-0"
                                type="button"
                                onClick={clearFilters}
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                    <TaskList
                        tasks={visibleTasks}
                        hasAnyTasks={tasks.length > 0}
                        isFiltered={isFiltered}
                        onAddTask={openNewTaskModal}
                        onClearFilters={clearFilters}
                        onToggle={toggleTask}
                        onEdit={openEditTaskModal}
                        onDelete={setTaskToDelete}
                    />
                </section>
                <section
                    className="container pb-5"
                    id="how-it-works"
                    aria-labelledby="how-it-works-title"
                >
                    <div className="card bg-body-tertiary border-0">
                        <div className="card-body p-4 p-lg-5">
                            <div className="row align-items-center g-4">
                                <div className="col-lg-4">
                                    <p className="small text-primary fw-semibold text-uppercase mb-2">
                                        Simple by design
                                    </p>
                                    <h2 className="h3 fw-bold mb-2" id="how-it-works-title">
                                        A short list, a steady pace.
                                    </h2>
                                    <p className="text-body-secondary mb-0">
                                        Taskflow keeps the everyday essentials close and easy to
                                        update.
                                    </p>
                                </div>
                                <div className="col-lg-8">
                                    <div className="row g-3">
                                        <div className="col-md-4">
                                            <div className="h-100 rounded-3 bg-body p-3">
                                                <span className="badge text-bg-primary mb-3">
                                                    01
                                                </span>
                                                <h3 className="h6">Capture a task</h3>
                                                <p className="small text-body-secondary mb-0">
                                                    Add a clear action with a category and priority.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="h-100 rounded-3 bg-body p-3">
                                                <span className="badge text-bg-primary mb-3">
                                                    02
                                                </span>
                                                <h3 className="h6">Make progress</h3>
                                                <p className="small text-body-secondary mb-0">
                                                    Mark tasks complete and keep your list current.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="h-100 rounded-3 bg-body p-3">
                                                <span className="badge text-bg-primary mb-3">
                                                    03
                                                </span>
                                                <h3 className="h6">Find your focus</h3>
                                                <p className="small text-body-secondary mb-0">
                                                    Search or filter the list when you need a
                                                    smaller view.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <TaskModal
                isOpen={isTaskModalOpen}
                task={editingTask}
                onSubmit={handleTaskSubmit}
                onClose={closeTaskModal}
            />
            <DeleteTaskModal
                isOpen={Boolean(taskToDelete)}
                task={taskToDelete}
                onConfirm={deleteTask}
                onClose={closeDeleteModal}
            />
        </div>
    );
}

export default App;

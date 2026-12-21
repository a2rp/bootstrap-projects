import { taskCategories, taskStatusFilters } from "../../data/taskData.js";

function TaskFilters({
    searchTerm,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    categoryFilter,
    onCategoryFilterChange,
}) {
    return (
        <div className="card mb-4">
            <div className="card-body p-3 p-lg-4">
                <div className="row align-items-center g-3">
                    <div className="col-lg-5">
                        <label className="visually-hidden" htmlFor="task-search">
                            Search tasks
                        </label>
                        <div className="input-group">
                            <span className="input-group-text bg-body" aria-hidden="true">
                                <i className="bi bi-search" />
                            </span>
                            <input
                                className="form-control"
                                id="task-search"
                                type="search"
                                value={searchTerm}
                                onChange={(event) => onSearchChange(event.target.value)}
                                placeholder="Search tasks or notes"
                            />
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div
                            className="d-flex flex-wrap gap-2 justify-content-lg-end"
                            aria-label="Filter by task status"
                        >
                            {taskStatusFilters.map((filter) => (
                                <button
                                    className={`btn btn-sm ${statusFilter === filter.id ? "btn-primary" : "btn-outline-secondary"}`}
                                    type="button"
                                    aria-pressed={statusFilter === filter.id}
                                    onClick={() => onStatusFilterChange(filter.id)}
                                    key={filter.id}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
                <div
                    className="d-flex flex-wrap align-items-center gap-2 mt-3"
                    aria-label="Filter by category"
                >
                    <span className="small text-body-secondary me-1">Category</span>
                    <button
                        className={`btn btn-sm ${categoryFilter === "all" ? "btn-dark" : "btn-outline-secondary"}`}
                        type="button"
                        aria-pressed={categoryFilter === "all"}
                        onClick={() => onCategoryFilterChange("all")}
                    >
                        All
                    </button>
                    {taskCategories.map((category) => (
                        <button
                            className={`btn btn-sm ${categoryFilter === category ? "btn-dark" : "btn-outline-secondary"}`}
                            type="button"
                            aria-pressed={categoryFilter === category}
                            onClick={() => onCategoryFilterChange(category)}
                            key={category}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TaskFilters;

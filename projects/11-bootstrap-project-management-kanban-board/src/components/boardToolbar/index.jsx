import { assignees, priorities } from "../../data/boardData.js";

export default function BoardToolbar({
    search,
    onSearch,
    priority,
    onPriorityChange,
    assignee,
    onAssigneeChange,
    onClear,
}) {
    const hasFilters = search || priority || assignee;

    return (
        <section className="card border-0 shadow-sm mb-4" aria-label="Board filters">
            <div className="card-body d-flex flex-column flex-xl-row gap-3 align-items-xl-center">
                <div className="input-group flex-grow-1">
                    <span className="input-group-text bg-body">
                        <i className="bi bi-search" aria-hidden="true" />
                    </span>
                    <label className="visually-hidden" htmlFor="taskSearch">
                        Search tasks
                    </label>
                    <input
                        className="form-control"
                        id="taskSearch"
                        type="search"
                        placeholder="Search tasks, descriptions, or labels..."
                        value={search}
                        onChange={(event) => onSearch(event.target.value)}
                    />
                </div>
                <div className="d-flex flex-column flex-sm-row gap-2">
                    <div>
                        <label className="visually-hidden" htmlFor="priorityFilter">
                            Filter by priority
                        </label>
                        <select
                            className="form-select"
                            id="priorityFilter"
                            value={priority}
                            onChange={(event) => onPriorityChange(event.target.value)}
                        >
                            <option value="">All priorities</option>
                            {priorities.map((item) => (
                                <option value={item.value} key={item.value}>
                                    {item.label} priority
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="visually-hidden" htmlFor="assigneeFilter">
                            Filter by assignee
                        </label>
                        <select
                            className="form-select"
                            id="assigneeFilter"
                            value={assignee}
                            onChange={(event) => onAssigneeChange(event.target.value)}
                        >
                            <option value="">Anyone</option>
                            {assignees.map((person) => (
                                <option value={person.id} key={person.id}>
                                    {person.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="button"
                        className="btn btn-outline-secondary text-nowrap"
                        onClick={onClear}
                        disabled={!hasFilters}
                    >
                        <i className="bi bi-arrow-counterclockwise me-2" aria-hidden="true" />
                        Clear
                    </button>
                </div>
            </div>
        </section>
    );
}

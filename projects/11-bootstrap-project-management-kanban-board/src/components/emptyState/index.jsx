export default function EmptyState({ hasFilters, onAddTask, onClear }) {
    return (
        <section className="card border-0 shadow-sm text-center py-5 px-3" role="status">
            <div className="card-body">
                <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary mb-3"
                    style={{ width: 64, height: 64 }}
                >
                    <i
                        className={`bi ${hasFilters ? "bi-search" : "bi-kanban"} fs-3`}
                        aria-hidden="true"
                    />
                </span>
                <h2 className="h5 fw-bold">
                    {hasFilters
                        ? "No tasks match these filters"
                        : "Your board is ready for its first task"}
                </h2>
                <p className="text-body-secondary mx-auto mb-4" style={{ maxWidth: 460 }}>
                    {hasFilters
                        ? "Try another search or clear the filters to see more of the work on this board."
                        : "Add a clear next step to give your team a useful place to begin."}
                </p>
                {hasFilters ? (
                    <button type="button" className="btn btn-outline-primary" onClick={onClear}>
                        Clear filters
                    </button>
                ) : (
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => onAddTask("backlog")}
                    >
                        <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                        Add your first task
                    </button>
                )}
            </div>
        </section>
    );
}

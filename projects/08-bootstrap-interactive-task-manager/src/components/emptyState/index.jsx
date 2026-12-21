function EmptyState({ hasAnyTasks, isFiltered, onAddTask, onClearFilters }) {
    const showNoMatch = isFiltered && hasAnyTasks;

    return (
        <div className="card text-center" role="status">
            <div className="card-body py-5 px-4">
                <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary-subtle text-primary p-4 mb-3"
                    aria-hidden="true"
                >
                    <i className={`bi ${showNoMatch ? "bi-search" : "bi-check2-square"} fs-3`} />
                </span>
                <h3 className="h5 mb-2">
                    {showNoMatch ? "No matching tasks" : "Your list is clear"}
                </h3>
                <p className="text-body-secondary mb-4">
                    {showNoMatch
                        ? "Try another search or reset the filters to see more tasks."
                        : "Capture a next step whenever you are ready to get started."}
                </p>
                {showNoMatch ? (
                    <button
                        className="btn btn-outline-primary"
                        type="button"
                        onClick={onClearFilters}
                    >
                        <i className="bi bi-arrow-counterclockwise me-2" aria-hidden="true" />
                        Clear filters
                    </button>
                ) : (
                    <button className="btn btn-primary" type="button" onClick={onAddTask}>
                        <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                        Add your first task
                    </button>
                )}
            </div>
        </div>
    );
}

export default EmptyState;

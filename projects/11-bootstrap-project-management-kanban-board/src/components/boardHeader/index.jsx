export default function BoardHeader({ taskCount, onAddTask }) {
    return (
        <header className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <div>
                <div className="text-uppercase text-primary fw-semibold small mb-2">
                    Product team workspace
                </div>
                <h1 className="display-6 fw-bold mb-2">Website refresh</h1>
                <p className="text-body-secondary mb-0">
                    A shared view of the work, decisions, and details moving this project forward.
                </p>
                <div className="small text-body-secondary mt-3">
                    <i className="bi bi-people me-2" aria-hidden="true" />
                    {taskCount} tasks across four stages
                </div>
            </div>
            <div className="d-flex flex-wrap gap-2">
                <button
                    type="button"
                    className="btn btn-primary px-3"
                    onClick={() => onAddTask("backlog")}
                >
                    <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                    Add task
                </button>
            </div>
        </header>
    );
}

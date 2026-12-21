function Hero({ onAddTask, totalTasks }) {
    return (
        <section className="container py-5" id="overview" aria-labelledby="hero-title">
            <div className="row align-items-center g-4 py-lg-4">
                <div className="col-lg-8 col-xl-7">
                    <p className="text-primary fw-semibold text-uppercase small mb-3">
                        A calmer way to get things done
                    </p>
                    <h1 className="display-4 fw-bold lh-sm mb-3" id="hero-title">
                        Make space for what matters.
                    </h1>
                    <p className="lead text-body-secondary mb-4">
                        Keep work, personal plans, and small next steps in one thoughtful list. Add
                        a task, make progress, and pick up where you left off.
                    </p>
                    <div className="d-flex flex-wrap align-items-center gap-3">
                        <button
                            className="btn btn-primary btn-lg"
                            type="button"
                            onClick={onAddTask}
                        >
                            <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                            Add a task
                        </button>
                        <a className="btn btn-outline-secondary btn-lg" href="#task-board">
                            View my list
                        </a>
                    </div>
                    <p className="small text-body-secondary mt-3 mb-0">
                        <i className="bi bi-lock me-2" aria-hidden="true" />
                        Private to this browser. No account needed.
                    </p>
                </div>
                <div className="col-lg-4 col-xl-5">
                    <div className="card border-0 bg-primary-subtle shadow-sm">
                        <div className="card-body p-4 p-xl-5">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div>
                                    <p className="small text-body-secondary mb-1">Your workspace</p>
                                    <h2 className="h4 mb-0">One step at a time</h2>
                                </div>
                                <span
                                    className="rounded-circle bg-primary text-white p-3"
                                    aria-hidden="true"
                                >
                                    <i className="bi bi-check2-all fs-4" />
                                </span>
                            </div>
                            <div className="d-flex align-items-end gap-2 mb-2">
                                <span className="display-5 fw-bold">{totalTasks}</span>
                                <span className="text-body-secondary pb-2">tasks in your list</span>
                            </div>
                            <p className="text-body-secondary mb-0">
                                Keep the next step clear, and let the rest wait its turn.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;

import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="page-wrap">
            <section className="dashboard-card text-center py-5 px-3 px-md-5">
                <span className="metric-icon bg-primary-subtle text-primary-emphasis mb-3">
                    <i className="bi bi-compass fs-4" aria-hidden="true" />
                </span>
                <p className="small fw-bold text-primary text-uppercase mb-2">Page not found</p>
                <h1 className="h3 fw-bold">This workspace view is unavailable.</h1>
                <p className="text-body-secondary mb-4">
                    The page may have moved, or the address may be incomplete.
                </p>
                <Link className="btn btn-primary" to="/overview">
                    <i className="bi bi-grid-1x2 me-2" aria-hidden="true" />
                    Return to overview
                </Link>
            </section>
        </div>
    );
}

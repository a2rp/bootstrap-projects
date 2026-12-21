import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="container py-5 text-center">
            <div className="display-1 fw-bold text-primary">404</div>
            <h1 className="h2 mt-3">This page is outside the system.</h1>
            <p className="text-body-secondary mb-4">
                The address may have changed, or the page does not exist.
            </p>
            <Link className="btn btn-primary" to="/">
                <i className="bi bi-arrow-left me-2" aria-hidden="true" />
                Back to overview
            </Link>
        </div>
    );
}

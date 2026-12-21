import { Link } from "react-router-dom";

const NotFound = () => (
    <main className="min-vh-100 d-flex align-items-center bg-body-tertiary">
        <div className="container py-5 text-center">
            <p className="display-1 fw-bold text-secondary mb-0">404</p>
            <p className="small fw-semibold text-uppercase text-secondary mb-2">Page not found</p>
            <h1 className="display-5 fw-semibold mb-3">This story has wandered off.</h1>
            <p className="lead text-secondary mx-auto mb-4" style={{ maxWidth: "36rem" }}>
                The link may be incorrect or the page may have moved. There are more thoughtful
                reads waiting on the home page.
            </p>
            <Link className="btn btn-dark btn-lg rounded-pill px-4" to="/">
                Return to the journal
                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
            </Link>
        </div>
    </main>
);

export default NotFound;

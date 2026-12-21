import { NavLink } from "react-router-dom";

const CoverageHero = () => {
    return (
        <section className="container py-4 py-lg-5" id="home" aria-labelledby="coverage-title">
            <div className="rounded-4 bg-dark text-white p-4 p-md-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-8">
                        <p className="text-uppercase small fw-semibold text-white-50 mb-3">
                            Bootstrap 5.3 · Full coverage showcase
                        </p>
                        <h1 className="display-3 fw-bold lh-1 mb-4" id="coverage-title">
                            Every component.
                            <br />
                            Every utility. In use.
                        </h1>
                        <p className="lead text-white-50 mb-4">
                            A complete, hands-on Bootstrap reference. Open a topic to see the
                            component or utility working in a real interface.
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                            <NavLink className="btn btn-light btn-lg" to="/components">
                                Explore components
                            </NavLink>
                            <NavLink className="btn btn-outline-light btn-lg" to="/utilities">
                                Explore utilities
                            </NavLink>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="card bg-white text-dark border-0">
                            <div className="card-body p-4">
                                <p className="text-uppercase small fw-semibold text-secondary mb-3">
                                    Coverage map
                                </p>
                                <div className="d-flex justify-content-between border-bottom pb-3 mb-3">
                                    <span>Components</span>
                                    <strong>24 topics</strong>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span>Utilities</span>
                                    <strong>20 topics</strong>
                                </div>
                                <p className="small text-secondary mt-3 mb-0">
                                    Responsive examples, built with Bootstrap classes and JavaScript
                                    behavior.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CoverageHero;

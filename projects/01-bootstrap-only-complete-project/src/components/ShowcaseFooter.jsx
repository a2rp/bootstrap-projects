import { NavLink } from "react-router-dom";

const ShowcaseFooter = () => {
    return (
        <footer className="border-top bg-body-tertiary">
            <div className="container-fluid py-4">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                    <div>
                        <p className="fw-semibold mb-1">Bootstrap Complete Showcase</p>
                        <p className="small text-secondary mb-0">
                            24 components · 20 utilities · Bootstrap 5.3
                        </p>
                    </div>
                    <nav className="nav gap-3" aria-label="Footer navigation">
                        <NavLink className="nav-link p-0" to="/">
                            All topics
                        </NavLink>
                        <NavLink className="nav-link p-0" to="/components">
                            Components
                        </NavLink>
                        <NavLink className="nav-link p-0" to="/utilities">
                            Utilities
                        </NavLink>
                    </nav>
                </div>
                <div className="border-top mt-4 pt-3 small text-secondary d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
                    <span>
                        © {new Date().getFullYear()} Bootstrap Complete Project. Built as a
                        hands-on Bootstrap reference.
                    </span>
                    <a
                        className="link-secondary fw-semibold text-decoration-none"
                        href="https://www.ashishranjan.net/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Built by Ashish Ranjan ↗
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default ShowcaseFooter;

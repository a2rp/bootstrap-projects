import { NavLink } from "react-router-dom";

const ShowcaseNavbar = () => {
    return (
        <header className="sticky-top" style={{ zIndex: 1030 }}>
            <nav
                className="navbar navbar-expand-lg bg-white border-bottom"
                aria-label="Main navigation"
            >
                <div className="container-fluid py-2">
                    <NavLink
                        className="navbar-brand d-flex align-items-center gap-2 fw-bold"
                        to="/"
                    >
                        <img src="/logo.png" alt="" width="36" height="36" />
                        <span>Bootstrap Complete</span>
                    </NavLink>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#showcaseNavigation"
                        aria-controls="showcaseNavigation"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="showcaseNavigation">
                        <ul className="navbar-nav ms-auto gap-lg-2">
                            <li className="nav-item">
                                <NavLink
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? "active fw-semibold" : ""}`
                                    }
                                    end
                                    to="/"
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? "active fw-semibold" : ""}`
                                    }
                                    to="/components"
                                >
                                    Components
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? "active fw-semibold" : ""}`
                                    }
                                    to="/utilities"
                                >
                                    Utilities
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default ShowcaseNavbar;

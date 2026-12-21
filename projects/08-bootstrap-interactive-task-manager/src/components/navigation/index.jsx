import { Collapse } from "bootstrap";
import { siteData } from "../../data/siteData.js";

function Navigation() {
    function closeMobileNavigation() {
        const navigationMenu = document.getElementById("taskflow-navigation");
        if (navigationMenu) Collapse.getOrCreateInstance(navigationMenu).hide();
    }

    return (
        <nav
            className="navbar navbar-expand-lg bg-body border-bottom sticky-top"
            aria-label="Main navigation"
        >
            <div className="container py-2">
                <a
                    className="navbar-brand d-flex align-items-center gap-2 fw-bold"
                    href="#overview"
                >
                    <span className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary text-white p-2">
                        <i className="bi bi-check2-square" aria-hidden="true" />
                    </span>
                    {siteData.name}
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#taskflow-navigation"
                    aria-controls="taskflow-navigation"
                    aria-expanded="false"
                    aria-label="Toggle task manager navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="taskflow-navigation">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 py-3 py-lg-0">
                        {siteData.navigation.map((item) => (
                            <li className="nav-item" key={item.href}>
                                <a
                                    className="nav-link"
                                    href={item.href}
                                    onClick={closeMobileNavigation}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav-item">
                            <a
                                className="btn btn-primary"
                                href="#task-board"
                                onClick={closeMobileNavigation}
                            >
                                <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                                Add a task
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;

import Collapse from "bootstrap/js/dist/collapse.js";
import { siteData } from "../../data/siteData.js";
import ThemeToggle from "../themeToggle/index.jsx";

function Navigation({ theme, onThemeToggle }) {
    function closeMenu() {
        const menu = document.getElementById("daymark-navigation-links");

        if (menu) {
            Collapse.getOrCreateInstance(menu).hide();
        }
    }

    return (
        <nav
            className="navbar navbar-expand-lg bg-body sticky-top border-bottom"
            aria-label="Main navigation"
        >
            <div className="container py-2">
                <a
                    className="navbar-brand d-flex align-items-center gap-2 fw-bold"
                    href="#top"
                    onClick={closeMenu}
                >
                    <span className="badge text-bg-primary rounded-3 px-2 py-2" aria-hidden="true">
                        D
                    </span>
                    <span>{siteData.brand}</span>
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#daymark-navigation-links"
                    aria-controls="daymark-navigation-links"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="daymark-navigation-links">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 pt-3 pt-lg-0">
                        {siteData.navigation.map((item) => (
                            <li className="nav-item" key={item.href}>
                                <a
                                    className="nav-link px-lg-3"
                                    href={item.href}
                                    onClick={closeMenu}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav-item ms-lg-2">
                            <ThemeToggle theme={theme} onToggle={onThemeToggle} />
                        </li>
                        <li className="nav-item ms-lg-2">
                            <a
                                className="btn btn-primary rounded-pill px-4"
                                href={siteData.actions.primary.href}
                                onClick={closeMenu}
                            >
                                {siteData.actions.primary.label}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;

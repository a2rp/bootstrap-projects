import Collapse from "bootstrap/js/dist/collapse.js";
import { siteData } from "../../data/siteData.js";

function Navigation() {
    function closeMenu() {
        const menu = document.getElementById("gallery-navigation-links");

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
                    <span className="badge text-bg-dark rounded-3 px-2 py-2" aria-hidden="true">
                        {siteData.mark}
                    </span>
                    <span>{siteData.name}</span>
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#gallery-navigation-links"
                    aria-controls="gallery-navigation-links"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="gallery-navigation-links">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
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
                            <a
                                className="btn btn-dark rounded-pill px-4"
                                href="#gallery"
                                onClick={closeMenu}
                            >
                                Browse collection
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;

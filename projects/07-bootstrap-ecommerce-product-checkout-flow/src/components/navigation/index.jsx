import Collapse from "bootstrap/js/dist/collapse.js";
import { siteData } from "../../data/siteData.js";

function Navigation({ itemCount, onOpenCart }) {
    function closeMenu() {
        const menu = document.getElementById("northline-navigation-links");

        if (menu) {
            Collapse.getOrCreateInstance(menu).hide();
        }
    }

    return (
        <nav
            className="navbar navbar-expand-lg bg-body sticky-top border-bottom"
            aria-label="Store navigation"
        >
            <div className="container py-2">
                <a
                    className="navbar-brand d-flex align-items-center gap-2 fw-bold"
                    href="#top"
                    onClick={closeMenu}
                >
                    <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-bold"
                        style={{ width: "2.25rem", height: "2.25rem" }}
                        aria-hidden="true"
                    >
                        {siteData.mark}
                    </span>
                    <span>{siteData.brand}</span>
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#northline-navigation-links"
                    aria-controls="northline-navigation-links"
                    aria-expanded="false"
                    aria-label="Toggle store navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="northline-navigation-links">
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
                            <button
                                className="btn btn-outline-dark position-relative rounded-pill px-3"
                                type="button"
                                onClick={onOpenCart}
                            >
                                <i className="bi bi-bag me-2" aria-hidden="true" />
                                {siteData.actions.cart}
                                <span className="badge rounded-pill text-bg-primary ms-2">
                                    {itemCount}
                                </span>
                                <span className="visually-hidden">items in bag</span>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;

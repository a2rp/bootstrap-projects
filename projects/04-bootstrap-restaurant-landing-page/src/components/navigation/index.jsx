import { useState } from "react";
import siteData from "../../data/siteData";

function Navigation() {
    const [menuOpen, setMenuOpen] = useState(false);

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav
            className="navbar navbar-expand-lg bg-body-tertiary sticky-top border-bottom"
            aria-label="Main navigation"
        >
            <div className="container">
                <a className="navbar-brand fw-bold" href="#home" onClick={closeMenu}>
                    <i className="bi bi-fire text-danger me-2" aria-hidden="true" />
                    {siteData.brand}
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-controls="restaurant-navigation"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    onClick={() => setMenuOpen((isOpen) => !isOpen)}
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div
                    className={`collapse navbar-collapse${menuOpen ? " show" : ""}`}
                    id="restaurant-navigation"
                >
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
                        {siteData.navigation.map((link) => (
                            <li className="nav-item" key={link.href}>
                                <a className="nav-link" href={link.href} onClick={closeMenu}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav-item ms-lg-2">
                            <button
                                className="btn btn-danger"
                                type="button"
                                data-bs-toggle="modal"
                                data-bs-target={siteData.hero.secondaryAction.modalTarget}
                                onClick={closeMenu}
                            >
                                <i className="bi bi-calendar2-check me-2" aria-hidden="true" />
                                Reserve a table
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;

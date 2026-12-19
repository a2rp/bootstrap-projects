import { Collapse } from "bootstrap";
import siteData from "../../data/siteData.js";

const Navigation = () => {
    const closeMobileMenu = () => {
        const menu = document.querySelector("#flowbase-navigation");

        if (menu && window.matchMedia("(max-width: 991.98px)").matches) {
            Collapse.getOrCreateInstance(menu).hide();
        }
    };

    return (
        <nav
            className="navbar navbar-expand-lg bg-body-tertiary sticky-top border-bottom"
            aria-label="Main navigation"
        >
            <div className="container">
                <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#home">
                    <span className="badge text-bg-primary rounded-3 p-2" aria-hidden="true">
                        <i className="bi bi-grid-1x2-fill" />
                    </span>
                    {siteData.brand}
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flowbase-navigation"
                    aria-controls="flowbase-navigation"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="flowbase-navigation">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
                        {siteData.navigation.map((item) => (
                            <li className="nav-item" key={item.href}>
                                <a
                                    className="nav-link"
                                    href={item.href}
                                    onClick={closeMobileMenu}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav-item ms-lg-2">
                            <a
                                className="btn btn-primary"
                                href="#pricing"
                                onClick={closeMobileMenu}
                            >
                                See plans
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;

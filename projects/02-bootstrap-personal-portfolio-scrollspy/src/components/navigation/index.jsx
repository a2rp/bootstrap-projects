import { Collapse } from "bootstrap";
import portfolioData from "../../data/portfolioData.js";

const Navigation = () => {
    const closeMobileMenu = () => {
        const menu = document.querySelector("#portfolio-navigation");

        if (menu && window.matchMedia("(max-width: 991.98px)").matches) {
            Collapse.getOrCreateInstance(menu).hide();
        }
    };

    return (
        <nav
            id="portfolio-navbar"
            className="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top"
            aria-label="Main navigation"
        >
            <div className="container">
                <a className="navbar-brand fw-bold" href="#home">
                    {portfolioData.profile.name}
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#portfolio-navigation"
                    aria-controls="portfolio-navigation"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="portfolio-navigation">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        {portfolioData.navigation.map((item) => (
                            <li className="nav-item" key={item.id}>
                                <a
                                    className="nav-link"
                                    href={`#${item.id}`}
                                    onClick={closeMobileMenu}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;

import styles from "./style.module.css";

function Navigation({ profile, items }) {
    return (
        <nav
            id="portfolio-navigation"
            className={`navbar navbar-expand-lg navbar-dark sticky-top border-bottom ${styles.navigation}`}
            aria-label="Main navigation"
        >
            <div className="container">
                <a className="navbar-brand fw-bold" href="#home">
                    <span className={styles.brandMark}>{profile.initials}</span>
                    <span className="ms-2">{profile.name}</span>
                </a>
                <button
                    className={`navbar-toggler ${styles.toggle}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#portfolio-menu"
                    aria-controls="portfolio-menu"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="portfolio-menu">
                    <ul className="navbar-nav ms-auto">
                        {items.map(({ id, label }) => (
                            <li className="nav-item" key={id}>
                                <a
                                    className={`nav-link ${styles.navLink}`}
                                    href={`#${id}`}
                                    data-bs-toggle="collapse"
                                    data-bs-target="#portfolio-menu"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;

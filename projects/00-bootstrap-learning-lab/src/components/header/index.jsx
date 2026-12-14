import { useEffect, useState } from "react";
import { FiArrowUpRight, FiGithub, FiHome, FiMenu, FiX } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./styles.module.css";

const Header = () => {
    const [openPath, setOpenPath] = useState(null);
    const { pathname } = useLocation();
    const isMenuOpen = openPath === pathname;

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setOpenPath(null);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isMenuOpen]);

    const closeMenu = () => setOpenPath(null);

    return (
        <header className={styles.header} id="top">
            <div className={styles.inner}>
                <NavLink className={styles.brand} to="/" aria-label="Bootstrap Learning Lab home">
                    <img src="/logo.png" width="65" height="46" alt="" />
                    <span>
                        Bootstrap Learning
                        <strong>Lab</strong>
                    </span>
                </NavLink>

                <button
                    aria-controls="site-menu"
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    className={styles.menuButton}
                    onClick={() => setOpenPath(isMenuOpen ? null : pathname)}
                    type="button"
                >
                    {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>
            </div>

            <button
                aria-hidden={!isMenuOpen}
                aria-label="Close navigation menu"
                className={`${styles.backdrop} ${isMenuOpen ? styles.backdropOpen : ""}`}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                type="button"
            />

            <nav
                aria-hidden={!isMenuOpen}
                aria-label="Main navigation"
                className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}`}
                id="site-menu"
            >
                <div className={styles.menuHeader}>
                    <span>Menu</span>
                    <button
                        aria-label="Close navigation menu"
                        className={styles.closeButton}
                        onClick={closeMenu}
                        tabIndex={isMenuOpen ? 0 : -1}
                        type="button"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </div>
                <NavLink
                    className={({ isActive }) =>
                        `${styles.link} ${isActive ? styles.active : ""}`
                    }
                    onClick={closeMenu}
                    to="/"
                    end
                    tabIndex={isMenuOpen ? 0 : -1}
                >
                    <span className={styles.linkText}>
                        <span className={styles.linkTitle}>
                            <FiHome aria-hidden="true" />
                            <strong>Home</strong>
                        </span>
                        <small>/</small>
                    </span>
                </NavLink>
                <a
                    className={styles.link}
                    href="https://github.com/a2rp/bootstrap-projects"
                    onClick={closeMenu}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={isMenuOpen ? 0 : -1}
                >
                    <span className={styles.linkText}>
                        <span className={styles.linkTitle}>
                            <FiGithub aria-hidden="true" />
                            <strong>Repository</strong>
                        </span>
                        <small>github.com/a2rp/bootstrap-projects</small>
                    </span>
                    <FiArrowUpRight aria-hidden="true" />
                </a>
            </nav>
        </header>
    );
};

export default Header;

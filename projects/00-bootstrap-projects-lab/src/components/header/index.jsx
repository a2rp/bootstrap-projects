import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const Header = () => {
    return (
        <header className={styles.header} id="top">
            <div className={styles.inner}>
                <NavLink className={styles.brand} to="/" aria-label="Bootstrap Projects Lab home">
                    <img src="/logo.png" width="65" height="46" alt="" />
                    <span>
                        Bootstrap Projects
                        <strong>Lab</strong>
                    </span>
                </NavLink>

                <nav className={styles.navigation} aria-label="Main navigation">
                    <NavLink
                        className={({ isActive }) =>
                            `${styles.link} ${isActive ? styles.active : ""}`
                        }
                        to="/"
                        end
                    >
                        Home
                    </NavLink>
                    <a
                        className={styles.link}
                        href="https://github.com/a2rp/bootstrap-projects"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Repository
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;

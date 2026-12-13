import { FiGrid, FiInfo } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
    <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="Component Gallery home">
            <img src="/logo.png" alt="" />
            <span>Component Gallery</span>
        </a>
        <nav className={styles.navigation} aria-label="Main navigation">
            <a href="#home"><FiGrid aria-hidden="true" /> Home</a>
            <a href="#about"><FiInfo aria-hidden="true" /> About</a>
        </nav>
    </header>
);

export default Header;

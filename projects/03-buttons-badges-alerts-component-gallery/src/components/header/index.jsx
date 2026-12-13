import { FiBell, FiCircle, FiGrid, FiInfo, FiSquare } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
    <header className={styles.header}>
        <a className={styles.brand} href="#home" aria-label="Component Studio home">
            <img src="/logo.png" alt="" />
            <span>Component Studio</span>
        </a>
        <nav className={styles.navigation} aria-label="Main navigation">
            <a href="#home"><FiGrid aria-hidden="true" /> Home</a>
            <a href="#buttons"><FiSquare aria-hidden="true" /> Buttons</a>
            <a href="#badges"><FiCircle aria-hidden="true" /> Badges</a>
            <a href="#alerts"><FiBell aria-hidden="true" /> Alerts</a>
            <a href="#about"><FiInfo aria-hidden="true" /> About</a>
        </nav>
    </header>
);

export default Header;

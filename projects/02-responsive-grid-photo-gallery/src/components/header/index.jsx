import { LuHouse, LuImages, LuInfo } from "react-icons/lu";
import styles from "./styles.module.css";

const Header = () => {
    return (
        <header className={styles.header}>
            <a className={styles.brand} href="#home" aria-label="Visual Archive home">
                <img src="/logo.png" alt="" width="36" height="36" />
                <span>Visual Archive</span>
            </a>

            <nav className={styles.navigation} aria-label="Main navigation">
                <a href="#home">
                    <LuHouse aria-hidden="true" />
                    <span>Home</span>
                </a>
                <a href="#gallery">
                    <LuImages aria-hidden="true" />
                    <span>Gallery</span>
                </a>
                <a href="#about">
                    <LuInfo aria-hidden="true" />
                    <span>About</span>
                </a>
            </nav>
        </header>
    );
};

export default Header;

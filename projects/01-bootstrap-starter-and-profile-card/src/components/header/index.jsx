import styles from "./styles.module.css";

const Header = () => {
    return (
        <header className={`${styles.header} navbar`}>
            <a className={`${styles.brand} navbar-brand`} href="#home">
                <img src="/logo.png" alt="" width="36" height="36" />
                <span>Ashish Ranjan</span>
            </a>

            <nav className={`${styles.navigation} nav`} aria-label="Main navigation">
                <a className="nav-link" href="#home">Home</a>
                <a className="nav-link" href="#about">About</a>
            </nav>
        </header>
    );
};

export default Header;

import React, { useState } from "react";
import { FiBookOpen, FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const links = [
    { label: "Home", href: "#home" },
    { label: "Stories", href: "#articles" },
    { label: "About", href: "#about" },
    { label: "Subscribe", href: "#contact" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.topline}><span>Independent journal for curious minds</span><span>Ideas / Culture / Craft</span></div>
            <div className={`container ${styles.inner}`}>
                <a className={styles.brand} href="#home" onClick={() => setMenuOpen(false)} aria-label="The Margin home">
                    <FiBookOpen aria-hidden="true" />
                    <span>The Margin</span>
                </a>
                <button
                    className={styles.menuToggle}
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>
                <nav id="primary-navigation" className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`} aria-label="Main navigation">
                    {links.map(({ label, href }) => (
                        <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;

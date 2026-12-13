import React, { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const links = [
    { label: "Home", href: "#home" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
        <a className={styles.skipLink} href="#main-content">Skip to content</a>
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <a className={styles.brand} href="#home" onClick={() => setMenuOpen(false)} aria-label="Ashish Ranjan, home">
                    <img className={styles.logo} src="/logo.png" alt="" />
                    <span className={styles.brandName}>Ashish Ranjan</span>
                </a>
                <button className={styles.menuToggle} type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
                    {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>
                <nav id="primary-navigation" className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`} aria-label="Main navigation">
                    {links.map((link) => <a className={styles.navLink} href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
                    <a className={styles.navCta} href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <FiArrowUpRight aria-hidden="true" /></a>
                </nav>
            </div>
        </header>
        </>
    );
};

export default Header;

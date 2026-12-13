import React, { useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const links = [
    { label: "Pricing", href: "#pricing" },
    { label: "Stories", href: "#stories" },
    { label: "FAQ", href: "#faq" },
    { label: "About", href: "#about" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <a className={styles.brand} href="#pricing" aria-label="Tandem home">
                <span className={styles.brandMark}>t</span>
                <span>Tandem</span>
            </a>
            <button
                className={styles.menuToggle}
                type="button"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                aria-controls="site-navigation"
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
            <nav id="site-navigation" className={`${styles.navigation} ${menuOpen ? styles.navigationOpen : ""}`} aria-label="Page sections">
                {links.map((link) => (
                    <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
                ))}
                <a className={styles.navCta} href="#pricing" onClick={() => setMenuOpen(false)}>
                    Find your plan <FiArrowUpRight aria-hidden="true" />
                </a>
            </nav>
        </header>
    );
};

export default Header;

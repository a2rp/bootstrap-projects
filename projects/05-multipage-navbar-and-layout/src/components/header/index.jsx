import React, { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const links = [
    { label: "Overview", href: "#home" },
    { label: "Projects", href: "#work" },
    { label: "Workflow", href: "#process" },
    { label: "Studio", href: "#about" },
    { label: "Contact", href: "#contact" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sectionElements = links
            .map(({ href }) => document.getElementById(href.slice(1)))
            .filter(Boolean);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        }, { rootMargin: "-38% 0px -52% 0px", threshold: 0 });

        sectionElements.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <a className={styles.brand} href="#home" onClick={() => setMenuOpen(false)} aria-label="Studio Workbench, overview">
                    <img className={styles.logo} src="/logo.png" alt="" />
                    <span>Studio Workbench</span>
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
                <nav
                    id="primary-navigation"
                    className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
                    aria-label="Main navigation"
                >
                    {links.map(({ label, href }) => {
                        const sectionId = href.slice(1);
                        return (
                            <a
                                className={`${styles.navLink} ${activeSection === sectionId ? styles.active : ""}`}
                                href={href}
                                key={href}
                                aria-current={activeSection === sectionId ? "location" : undefined}
                                onClick={() => setMenuOpen(false)}
                            >
                                {label}
                            </a>
                        );
                    })}
                    <a className={styles.navAction} href="#contact" onClick={() => setMenuOpen(false)}>
                        New brief <FiArrowUpRight aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;

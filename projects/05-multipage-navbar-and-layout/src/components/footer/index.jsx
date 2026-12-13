import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const quickLinks = [
    { label: "Projects", href: "#work" },
    { label: "Workflow", href: "#process" },
    { label: "Contact", href: "#contact" },
];

const Footer = () => (
    <footer className={styles.footer}>
        <div className={`container ${styles.inner}`}>
            <span>© {new Date().getFullYear()} Studio Workbench. All rights reserved.</span>
            <nav className={styles.links} aria-label="Footer navigation">
                {quickLinks.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
            </nav>
            <span>
                Developed by <a href="https://www.ashishranjan.net/">Ashish Ranjan <FiArrowUpRight aria-hidden="true" /></a>
            </span>
        </div>
    </footer>
);

export default Footer;

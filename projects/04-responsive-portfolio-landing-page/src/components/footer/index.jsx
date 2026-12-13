import React from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiYoutube } from "react-icons/fi";
import styles from "./styles.module.css";

const socialLinks = [
    { label: "GitHub", href: "https://github.com/a2rp", Icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", Icon: FiLinkedin },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", Icon: FiYoutube },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", Icon: FiMail },
];

const Footer = () => (
    <footer className={styles.footer}>
        <div className={`container ${styles.inner}`}>
            <div className={styles.copy}>
                <span>© {new Date().getFullYear()} Ashish Ranjan. All rights reserved.</span>
                <span>Developed by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a></span>
            </div>
            <nav className={styles.socials} aria-label="Social links">
                {socialLinks.map(({ label, href, Icon }) => (
                    <a className={styles.socialLink} href={href} key={label} aria-label={label} title={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                        <Icon aria-hidden="true" />
                        {href.startsWith("http") && <FiArrowUpRight className={styles.externalIcon} aria-hidden="true" />}
                    </a>
                ))}
            </nav>
        </div>
    </footer>
);

export default Footer;

import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Footer = () => (
    <footer className={styles.footer}>
        <div className={`container ${styles.inner}`}>
            <span className={styles.copyright}>&copy; {new Date().getFullYear()} The Margin. All rights reserved.</span>
            <div className={styles.credit}>Developed by <a href="https://www.ashishranjan.net/">Ashish Ranjan <FiArrowUpRight aria-hidden="true" /></a></div>
        </div>
    </footer>
);

export default Footer;

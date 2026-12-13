import React from "react";
import { FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import styles from "./styles.module.css";

const Footer = () => (
    <footer className={styles.footer}>
        <div className={`container ${styles.inner}`}>
            <a className={styles.brand} href="#home"><FiBookOpen aria-hidden="true" /> The Margin</a>
            <p>Stories worth slowing down for.</p>
            <div className={styles.credit}>Developed by <a href="https://www.ashishranjan.net/">Ashish Ranjan <FiArrowUpRight aria-hidden="true" /></a></div>
        </div>
    </footer>
);

export default Footer;

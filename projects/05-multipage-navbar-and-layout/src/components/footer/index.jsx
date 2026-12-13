import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Footer = () => (
    <footer className={styles.footer}>
        <div className={`container ${styles.inner}`}>
            <span>© {new Date().getFullYear()} Studio Workbench. All rights reserved.</span>
            <span>
                Developed by <a href="https://www.ashishranjan.net/">Ashish Ranjan <FiArrowUpRight aria-hidden="true" /></a>
            </span>
        </div>
    </footer>
);

export default Footer;

import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Footer = () => (
    <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Tandem. All rights reserved.</p>
        <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
            Developed by Ashish Ranjan <FiArrowUpRight aria-hidden="true" />
        </a>
    </footer>
);

export default Footer;

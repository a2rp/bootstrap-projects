import React from "react";
import styles from "./styles.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <span>© {new Date().getFullYear()} All rights reserved.</span>
    <span>Contact form demonstration</span>
  </footer>
);

export default Footer;

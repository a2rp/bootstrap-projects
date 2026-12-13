import React from "react";
import styles from "./styles.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <span>© {new Date().getFullYear()} All rights reserved.</span>
    <span>
      Developed by <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">Ashish Ranjan</a>
    </span>
  </footer>
);

export default Footer;

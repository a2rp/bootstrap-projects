import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
  <header className={styles.header}>
    <a className={styles.brand} href="#home" aria-label="Common Ground Studio home">
      <img src="/logo.png" alt="" />
      <span>Common Ground</span>
    </a>
    <nav className={styles.nav} aria-label="Main navigation">
      <a href="#contact">Contact</a>
      <a href="#about">About</a>
      <a className={styles.contactLink} href="#contact">
        Start a conversation <FiArrowUpRight aria-hidden="true" />
      </a>
    </nav>
  </header>
);

export default Header;

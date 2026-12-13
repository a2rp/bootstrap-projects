import React from "react";
import { FiArrowUpRight, FiGrid } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
  <header className={styles.header}>
    <a className={styles.brand} href="#home" aria-label="Fieldnote dashboard home">
      <span className={styles.mark}><FiGrid aria-hidden="true" /></span>
      <span>Fieldnote</span>
    </a>
    <nav className={styles.nav} aria-label="Page sections">
      <a href="#home">Overview</a>
      <a href="#about">About</a>
    </nav>
    <a className={styles.account} href="#about">Workspace <FiArrowUpRight aria-hidden="true" /></a>
  </header>
);

export default Header;

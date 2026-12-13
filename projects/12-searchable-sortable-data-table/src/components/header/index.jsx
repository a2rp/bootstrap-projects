import React from "react";
import { FiArrowUpRight, FiGrid } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
  <header className={styles.header}>
    <a className={styles.brand} href="#home" aria-label="Index home">
      <img src="/logo.png" alt="Ashish Ranjan logo" />
      <span>index<span className={styles.brandDot}>.</span></span>
      <span className={styles.workspace}><FiGrid aria-hidden="true" /> workspace</span>
    </a>
    <nav className={styles.nav} aria-label="Main navigation">
      <a href="#home" aria-current="page">Records</a>
      <a href="#about">About this demo <FiArrowUpRight aria-hidden="true" /></a>
    </nav>
  </header>
);

export default Header;

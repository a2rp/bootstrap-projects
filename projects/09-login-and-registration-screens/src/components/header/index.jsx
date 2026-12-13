import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
  <header className={styles.header}>
    <a className={styles.brand} href="#home" aria-label="Luma Access home">
      <img src="/logo.png" alt="" />
      <span>Luma <i>/</i> Access</span>
    </a>
    <nav className={styles.nav} aria-label="Main navigation">
      <a href="#home">Sign in</a>
      <a href="#about">About</a>
      <a className={styles.helpLink} href="#about">How it works <FiArrowUpRight aria-hidden="true" /></a>
    </nav>
  </header>
);

export default Header;

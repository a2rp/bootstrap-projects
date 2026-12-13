import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = () => (
  <header className={styles.header}>
    <a className={styles.brand} href="#home" aria-label="Common Ground Studio home">
      <img src="/logo.png" alt="" />
      <span>Common Ground</span>
    </a>
    <a className={styles.contactLink} href="#contact">
      Start a conversation <FiArrowUpRight aria-hidden="true" />
    </a>
  </header>
);

export default Header;

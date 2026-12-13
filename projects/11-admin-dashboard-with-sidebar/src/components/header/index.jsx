import React from "react";
import { FiBell, FiChevronDown, FiMenu, FiSearch } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = ({ onMenuClick }) => (
  <header className={styles.header}>
    <button className={styles.menuButton} type="button" onClick={onMenuClick} aria-label="Open navigation menu"><FiMenu /></button>
    <a className={styles.brand} href="#home" aria-label="Orbit dashboard home"><span className={styles.brandMark}>O</span><span>Orbit<span className={styles.brandDot}>.</span></span></a>
    <div className={styles.searchHint}><FiSearch /><span>Search anything</span><kbd>Ctrl K</kbd></div>
    <nav className={styles.nav} aria-label="Page sections"><a href="#home">Overview</a><a href="#about">About</a></nav>
    <div className={styles.actions}>
      <button className={styles.iconButton} type="button" aria-label="Notifications"><FiBell /><i /></button>
      <button className={styles.accountButton} type="button"><img src="/profile.png" alt="" /><span><b>Alex Morgan</b><small>Workspace admin</small></span><FiChevronDown /></button>
    </div>
  </header>
);

export default Header;

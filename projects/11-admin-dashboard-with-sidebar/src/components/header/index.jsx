import React from "react";
import { FiBell, FiMenu, FiSearch } from "react-icons/fi";
import styles from "./styles.module.css";

const Header = ({ onMenuClick, menuOpen }) => (
  <header className={styles.header}>
    <button className={styles.menuButton} type="button" onClick={onMenuClick} aria-label="Open navigation menu" aria-controls="main-sidebar" aria-expanded={menuOpen}><FiMenu /></button>
    <a className={styles.brand} href="#home" aria-label="Orbit dashboard home"><span className={styles.brandMark}>O</span><span>Orbit<span className={styles.brandDot}>.</span></span></a>
    <a className={styles.searchHint} href="#activity"><FiSearch /><span>Find projects and people</span></a>
    <nav className={styles.nav} aria-label="Page sections"><a href="#home">Overview</a><a href="#about">About</a></nav>
    <div className={styles.actions}>
      <a className={styles.iconButton} href="#activity" aria-label="Jump to recent activity"><FiBell /><i /></a>
      <div className={styles.accountButton}><img src="/profile.png" alt="" /><span><b>Alex Morgan</b><small>Workspace admin</small></span></div>
    </div>
  </header>
);

export default Header;

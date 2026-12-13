import React, { useEffect, useState } from "react";
import { FiActivity, FiBarChart2, FiBriefcase, FiHelpCircle, FiHome, FiSettings, FiUsers, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const links = [
  { label: "Overview", href: "#home", icon: FiHome },
  { label: "Activity", href: "#activity", icon: FiActivity, count: "8" },
  { label: "Reports", href: "#reports", icon: FiBarChart2 },
  { label: "Team", href: "#team", icon: FiUsers },
  { label: "Projects", href: "#projects", icon: FiBriefcase },
  { label: "About Orbit", href: "#about", icon: FiSettings },
];

const Sidebar = ({ open, onClose }) => {
  const [active, setActive] = useState("Overview");
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open, onClose]);
  return (
    <>
      <button className={`${styles.scrim} ${open ? styles.scrimVisible : ""}`} type="button" aria-label="Close navigation" onClick={onClose} />
      <aside id="main-sidebar" className={`${styles.sidebar} ${open ? styles.open : ""}`} aria-label="Main navigation" aria-hidden={mobile && !open}>
        <div className={styles.mobileHead}><b>Workspace</b><button type="button" onClick={onClose} aria-label="Close menu"><FiX /></button></div>
        <p className={styles.sectionLabel}>WORKSPACE</p>
        <nav className={styles.nav}>
          {links.map(({ label, href, icon: Icon, count }) => <a key={label} className={active === label ? styles.active : ""} href={href} onClick={() => { setActive(label); onClose(); }}><Icon /><span>{label}</span>{count && <small>{count}</small>}</a>)}
        </nav>
        <div className={styles.workspaceCard}>
          <div className={styles.cardIcon}><FiBriefcase /></div>
          <b>Studio North</b>
          <span>Professional plan</span>
          <div className={styles.usage}><i /></div>
          <small>8.2 GB of 15 GB used</small>
        </div>
        <a className={styles.helpLink} href="#about"><FiHelpCircle /><span>Help center</span></a>
        <div className={styles.sidebarFoot}><span className={styles.onlineDot} /> All systems operational</div>
      </aside>
    </>
  );
};

export default Sidebar;

import React from "react";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const StatCard = ({ label, value, change, detail, icon: Icon, tone = "mint", down = false }) => (
  <article className={`${styles.card} ${styles[tone]}`}>
    <div className={styles.top}>
      <span className={styles.label}>{label}</span>
      <span className={styles.icon}><Icon aria-hidden="true" /></span>
    </div>
    <strong className={styles.value}>{value}</strong>
    <div className={styles.bottom}>
      <span className={`${styles.change} ${down ? styles.down : ""}`}>
        {down ? <FiArrowDownRight aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}{change}
      </span>
      <span>{detail}</span>
    </div>
  </article>
);

export default StatCard;

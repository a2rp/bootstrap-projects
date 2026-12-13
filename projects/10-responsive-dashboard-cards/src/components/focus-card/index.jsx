import React, { useState } from "react";
import { FiArrowUpRight, FiTarget } from "react-icons/fi";
import styles from "./styles.module.css";

const FocusCard = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <article className={styles.card} aria-labelledby="focus-title">
      <div className={styles.topline}><span className={styles.icon}><FiTarget aria-hidden="true" /></span><span className={styles.badge}>ON TRACK</span></div>
      <h3 id="focus-title">Weekly focus</h3>
      <p className={styles.description}>A little progress adds up. Your team is close to this week's target.</p>
      <div className={styles.progressRow}>
        <div className={styles.ring} role="img" aria-label="86 percent of weekly focus goal completed">
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle className={styles.track} cx="50" cy="50" r="42" /><circle className={styles.progress} cx="50" cy="50" r="42" /></svg>
          <strong>86<span>%</span></strong>
        </div>
        <div><strong className={styles.goal}>86 / 100</strong><span className={styles.goalLabel}>focus points</span><span className={styles.remaining}>14 points to goal</span></div>
      </div>
      <button className={styles.detailsButton} type="button" aria-expanded={detailsOpen} onClick={() => setDetailsOpen((open) => !open)}>
        {detailsOpen ? "Hide goal details" : "View goal details"}<FiArrowUpRight aria-hidden="true" />
      </button>
      {detailsOpen && <p className={styles.details}>The weekly goal combines completed tasks, project updates, and focused work sessions.</p>}
    </article>
  );
};

export default FocusCard;

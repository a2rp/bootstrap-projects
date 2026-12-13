import React from "react";
import styles from "./styles.module.css";

const Home = () => (
  <main id="home" className={styles.home} aria-labelledby="page-title">
    <div className={styles.content}>
      <div className={styles.headingRow}>
        <div>
          <p className={styles.eyebrow}>Workspace / Operations</p>
          <h1 id="page-title">Records directory</h1>
          <p className={styles.description}>A focused index of teams, projects, and the people moving them forward.</p>
        </div>
        <span className={styles.syncBadge}><span /> Sample workspace</span>
      </div>
      <div className={styles.metrics} aria-label="Directory overview">
        <article className={styles.metric}><span>Total records</span><strong>128</strong><small>Across every workspace</small></article>
        <article className={styles.metric}><span>In progress</span><strong>36</strong><small>Work currently underway</small></article>
        <article className={styles.metric}><span>Needs review</span><strong>08</strong><small>Ready for a quick check</small></article>
        <article className={styles.metric}><span>Completed</span><strong>84</strong><small>Closed this quarter</small></article>
      </div>
      <div className={styles.tableMount} id="records" aria-label="Records table preview">
        <div className={styles.loadingLine} />
        <p>Records table component is being prepared.</p>
      </div>
    </div>
  </main>
);

export default Home;
import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="about-title">
    <div className={styles.content}>
      <p className={styles.eyebrow}>A dashboard should answer questions quickly</p>
      <h2 id="about-title">A calm workspace for everyday decisions</h2>
      <p className={styles.copy}>
        Fieldnote brings team goals, weekly progress, and recent activity into one readable view. The
        sample figures are illustrative, so you can explore the layout without connecting an account.
      </p>
      <div className={styles.points}>
        <article><strong>Scan the signal</strong><span>Summary cards make the important numbers easy to compare.</span></article>
        <article><strong>Follow the week</strong><span>A small trend view gives context to progress over time.</span></article>
        <article><strong>Stay oriented</strong><span>Responsive cards rearrange to keep the same information useful on a phone.</span></article>
      </div>
    </div>
  </section>
);

export default About;

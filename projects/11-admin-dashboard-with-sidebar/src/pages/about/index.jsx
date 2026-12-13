import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="about-title">
    <div className={styles.aboutCard}>
      <p className={styles.eyebrow}>ABOUT ORBIT</p>
      <h2 id="about-title">A calmer view of team operations</h2>
      <p>Orbit is a sample admin workspace that brings useful business signals into one place. It is designed to help a team spot changes, review current work, and find the next action without digging through separate screens.</p>
      <p>This learning project demonstrates a responsive sidebar, summary metrics, small data visualizations, and an activity list. The numbers and names are examples only. No account data is collected, and changes made in the interface are not saved to a server.</p>
    </div>
  </section>
);

export default About;

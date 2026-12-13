import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="about-title">
    <div className={styles.content}>
      <p className={styles.eyebrow}>About the example</p>
      <h2 id="about-title">A useful table is more than rows and columns.</h2>
      <p>This short section will explain the ideas behind this single-page data table.</p>
    </div>
  </section>
);

export default About;

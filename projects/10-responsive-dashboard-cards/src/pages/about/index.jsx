import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="about-title">
    <div className={styles.content}>
      <p>About this dashboard</p>
      <h2 id="about-title">A clear view of the work</h2>
    </div>
  </section>
);

export default About;

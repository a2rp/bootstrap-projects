import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section className={styles.section} id="about" aria-labelledby="about-title">
    <p className={styles.eyebrow}>A thoughtful first step</p>
    <h2 id="about-title">A good conversation starts with a clear question.</h2>
    <p className={styles.copy}>
      This sample shows how a contact form can guide someone from a blank page to a useful message.
      Labels stay visible, each field explains what it needs, and validation points to the place that
      needs attention instead of making people guess.
    </p>
    <p className={styles.note}>
      This is a front-end learning demo. It checks your entries in the browser and does not send or
      save personal information.
    </p>
  </section>
);

export default About;

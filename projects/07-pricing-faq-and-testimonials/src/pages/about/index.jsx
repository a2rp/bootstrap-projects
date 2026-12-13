import React from "react";
import styles from "./styles.module.css";

const About = () => (
    <section id="about" className={styles.about} aria-labelledby="about-title">
        <p className={styles.eyebrow}>About this page</p>
        <h2 id="about-title">Clarity makes good decisions easier.</h2>
        <p>Compare the options, learn how the service works, and choose with confidence.</p>
    </section>
);

export default About;

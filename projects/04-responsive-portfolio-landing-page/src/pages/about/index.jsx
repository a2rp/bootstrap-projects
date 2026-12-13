import React from "react";
import styles from "./styles.module.css";

const About = () => (
    <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={`container ${styles.content}`}>
            <p className={styles.eyebrow}>About</p>
            <h2 id="about-title">About section</h2>
        </div>
    </section>
);

export default About;

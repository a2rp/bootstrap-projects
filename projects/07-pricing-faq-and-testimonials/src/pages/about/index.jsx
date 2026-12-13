import React from "react";
import styles from "./styles.module.css";

const About = () => (
    <section id="about" className={styles.about} aria-labelledby="about-title">
        <p className={styles.eyebrow}>Why this experience is simple</p>
        <h2 id="about-title">Clarity makes good decisions easier.</h2>
        <p>
            Tandem brings plan details, customer stories, and common questions into one place.
            You can compare features before choosing, switch between monthly and annual prices,
            and open only the answers you need. This single-page project demonstrates responsive
            Bootstrap layout, reusable React sections, CSS Modules, and accessible interactions.
        </p>
    </section>
);

export default About;

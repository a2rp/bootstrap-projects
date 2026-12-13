import React from "react";
import styles from "./styles.module.css";

const About = () => (
    <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className="container">
            <h2 id="about-title">About section</h2>
            <p>A project section will go here.</p>
        </div>
    </section>
);

export default About;
